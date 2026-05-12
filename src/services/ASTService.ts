import ts from 'typescript';
import { CodeReviewIssue } from '../types/index.js';

export function analyzeAST(filePath: string, sourceCode: string): CodeReviewIssue[] {
  const issues: CodeReviewIssue[] = [];
  const sourceFile = ts.createSourceFile(filePath, sourceCode, ts.ScriptTarget.Latest, true);

  function visit(node: ts.Node) {
    // 1. Detect 'any' types (Unsafe)
    if (ts.isTypeReferenceNode(node) && node.typeName.getText() === 'any') {
      issues.push({
        severity: 'warning',
        file: filePath,
        issue: 'Unsafe "any" type detected',
        explanation: 'Avoid using "any" to maintain type safety. Use a specific type or "unknown".',
        fix: 'Replace "any" with a proper interface or type.',
        agent: 'AST-Scanner',
        confidence: 1.0,
      });
    }

    // 2. Detect Large Functions (> 50 lines)
    if (ts.isFunctionDeclaration(node) || ts.isArrowFunction(node) || ts.isMethodDeclaration(node)) {
      const { line } = sourceFile.getLineAndCharacterOfPosition(node.getStart());
      const end = sourceFile.getLineAndCharacterOfPosition(node.getEnd());
      if (end.line - line > 50) {
        issues.push({
          severity: 'suggestion',
          file: filePath,
          issue: 'Large function detected',
          explanation: `Function is ${end.line - line} lines long. Consider breaking it down into smaller modules.`,
          fix: 'Refactor logic into sub-functions.',
          agent: 'AST-Scanner',
          confidence: 0.9,
        });
      }
    }

    ts.forEachChild(node, visit);
  }

  visit(sourceFile);
  return issues;
}
