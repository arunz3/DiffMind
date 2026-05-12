import React from 'react';
import { Box, Text } from 'ink';
import { ReviewResponse, Severity, CodeReviewIssue } from '../types/index.js';
import { getLogo } from '../utils/branding.js';

const SeverityBadge = ({ severity }: { severity: Severity }) => {
  const themes: Record<Severity, { color: string; bg: string }> = {
    critical: { color: 'white', bg: '#ff5555' },
    warning: { color: 'black', bg: '#f1fa8c' },
    suggestion: { color: 'white', bg: '#6272a4' },
  };

  return (
    <Box backgroundColor={themes[severity].bg} paddingX={1}>
      <Text color={themes[severity].color} bold>
        {severity.toUpperCase()}
      </Text>
    </Box>
  );
};

const IssueCard = ({ issue }: { issue: CodeReviewIssue }) => (
  <Box flexDirection="column" marginBottom={1} borderStyle="round" borderColor="#44475a" padding={1}>
    <Box justifyContent="space-between" marginBottom={1}>
      <Box>
        <Text bold color="#8be9fd">{issue.file}</Text>
        {issue.agent && (
          <Text dimColor> • via {issue.agent}</Text>
        )}
      </Box>
      <SeverityBadge severity={issue.severity} />
    </Box>
    
    <Box marginBottom={1}>
      <Text bold color="#f8f8f2">{issue.issue}</Text>
    </Box>

    <Box marginBottom={1}>
      <Text color="#6272a4">{issue.explanation}</Text>
    </Box>

    <Box marginTop={1} paddingLeft={2} borderStyle="classic" borderColor="#50fa7b">
      <Text color="#50fa7b" bold>FIX → </Text>
      <Text italic color="#f8f8f2">{issue.fix}</Text>
    </Box>
  </Box>
);

export const ReviewResult = ({ review }: { review: ReviewResponse }) => {
  const issues = review.issues || [];
  const stats = review.stats;

  return (
    <Box flexDirection="column" padding={1}>
      <Box marginBottom={1}>
        <Text>{getLogo()}</Text>
      </Box>

      {stats && (
        <Box marginBottom={2} paddingX={1} borderStyle="double" borderColor="#bd93f9" justifyContent="space-around">
          <Box flexDirection="column" alignItems="center">
            <Text bold color="#6272a4">FILES</Text>
            <Text color="#8be9fd">{stats.filesAnalyzed}</Text>
          </Box>
          <Box flexDirection="column" alignItems="center">
            <Text bold color="#6272a4">LINES</Text>
            <Text color="#8be9fd">{stats.linesChanged}</Text>
          </Box>
          <Box flexDirection="column" alignItems="center">
            <Text bold color="#6272a4">CRITICAL</Text>
            <Text color="#ff5555">{stats.counts.critical}</Text>
          </Box>
          <Box flexDirection="column" alignItems="center">
            <Text bold color="#6272a4">WARNINGS</Text>
            <Text color="#f1fa8c">{stats.counts.warning}</Text>
          </Box>
          <Box flexDirection="column" alignItems="center">
            <Text bold color="#6272a4">TIME</Text>
            <Text color="#f8f8f2">{(stats.durationMs / 1000).toFixed(1)}s</Text>
          </Box>
        </Box>
      )}

      {issues.length === 0 ? (
        <Box padding={1} borderStyle="round" borderColor="#50fa7b">
          <Text color="#50fa7b" bold>✨ Review complete. Multi-agent consensus: System is stable.</Text>
        </Box>
      ) : (
        <Box flexDirection="column">
          {issues.map((issue, index) => (
            <IssueCard key={index} issue={issue} />
          ))}
        </Box>
      )}

      <Box marginTop={1} justifyContent="space-between">
        <Text dimColor>Elite Multi-Agent Pipeline</Text>
        <Text dimColor>DiffMind v4.0 Elite</Text>
      </Box>
    </Box>
  );
};
