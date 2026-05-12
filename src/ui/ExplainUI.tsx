import React from 'react';
import { Box, Text } from 'ink';
import { ExplanationResponse } from '../types/index.js';

export const ExplainUI = ({ response }: { response: ExplanationResponse }) => {
  return (
    <Box flexDirection="column" padding={1} borderStyle="round" borderColor="#bd93f9">
      <Box marginBottom={1}>
        <Text bold color="#bd93f9">🏗️ Architectural Analysis</Text>
      </Box>

      <Box marginBottom={1}>
        <Text italic color="#f8f8f2">{response.architecture}</Text>
      </Box>

      <Box flexDirection="column" marginBottom={1}>
        <Box>
          <Text bold color="#ff5555">Risks: </Text>
          <Text color="#f8f8f2">{response.risks.join(', ')}</Text>
        </Box>
        <Box>
          <Text bold color="#f1fa8c">Complexity: </Text>
          <Text color="#f8f8f2">{response.complexity.toUpperCase()}</Text>
        </Box>
      </Box>

      <Box flexDirection="column" marginBottom={1}>
        <Text bold color="#8be9fd">Patterns Detected:</Text>
        {response.patterns.map((p, i) => (
          <Text key={i} color="#f8f8f2">  • {p}</Text>
        ))}
      </Box>

      <Box flexDirection="column">
        <Text bold color="#50fa7b">Key Insights:</Text>
        {response.insights.map((insight, i) => (
          <Text key={i} color="#f8f8f2">  💡 {insight}</Text>
        ))}
      </Box>
    </Box>
  );
};
