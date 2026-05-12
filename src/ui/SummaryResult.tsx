import React from 'react';
import { Box, Text } from 'ink';
import { SummaryResponse } from '../types/index.js';

export const SummaryResult = ({ response }: { response: SummaryResponse }) => {
  return (
    <Box flexDirection="column" padding={1} borderStyle="round" borderColor="magenta">
      <Box marginBottom={1}>
        <Text bold color="magenta" underline>🚀 Pull Request Summary</Text>
      </Box>
      
      <Box marginBottom={1}>
        <Text color="white">{response.summary}</Text>
      </Box>

      <Box flexDirection="column">
        <Text bold color="cyan">Changelog:</Text>
        {response.changelog.map((item, index) => (
          <Box key={index} paddingLeft={2}>
            <Text color="white">- {item}</Text>
          </Box>
        ))}
      </Box>

      {response.changelog.length === 0 && (
        <Text dimColor italic>No specific changes listed.</Text>
      )}
    </Box>
  );
};
