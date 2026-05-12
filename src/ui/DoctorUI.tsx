import React from 'react';
import { Box, Text } from 'ink';
import { DoctorReport } from '../services/DoctorService.js';

export const DoctorUI = ({ report }: { report: DoctorReport }) => {
  const allGood = report.ollama && report.modelInstalled && report.gitRepo;

  return (
    <Box flexDirection="column" padding={1} borderStyle="round" borderColor={allGood ? '#50fa7b' : '#ff5555'}>
      <Box marginBottom={1}>
        <Text bold color={allGood ? '#50fa7b' : '#ff5555'}>
          {allGood ? '✅ System Healthy' : '❌ System Issues Detected'}
        </Text>
      </Box>

      <Box flexDirection="column" marginBottom={1}>
        <Text color={report.ollama ? '#50fa7b' : '#ff5555'}>
          {report.ollama ? '✓' : '✗'} Ollama Status: {report.ollama ? 'Running' : 'Not Found'}
        </Text>
        <Text color={report.modelInstalled ? '#50fa7b' : '#ff5555'}>
          {report.modelInstalled ? '✓' : '✗'} Model Status: {report.modelInstalled ? 'Installed' : 'Missing'}
        </Text>
        <Text color={report.gitRepo ? '#50fa7b' : '#ff5555'}>
          {report.gitRepo ? '✓' : '✗'} Git Status: {report.gitRepo ? 'Repository Found' : 'Not a Repo'}
        </Text>
      </Box>

      {report.issues.length > 0 && (
        <Box flexDirection="column" marginTop={1}>
          <Text bold color="#ff5555">Issues:</Text>
          {report.issues.map((issue, i) => (
            <Text key={i} color="#ff5555">  - {issue}</Text>
          ))}
        </Box>
      )}

      {report.suggestions.length > 0 && (
        <Box flexDirection="column" marginTop={1}>
          <Text bold color="#8be9fd">Suggestions:</Text>
          {report.suggestions.map((s, i) => (
            <Text key={i} color="#8be9fd">  - {s}</Text>
          ))}
        </Box>
      )}
    </Box>
  );
};
