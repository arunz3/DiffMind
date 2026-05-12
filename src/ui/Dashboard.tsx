import React, { useState, useEffect } from 'react';
import { Box, Text, useInput, useApp } from 'ink';
import BigText from 'ink-big-text';
import { ReviewStats } from '../types/index.js';

export const Dashboard = ({ stats }: { stats?: ReviewStats }) => {
  const { exit } = useApp();
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useInput((input, key) => {
    if (input === 'q' || key.escape) {
      exit();
    }
  });

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Box flexDirection="column" padding={1}>
      <Box marginBottom={1}>
        <BigText text="DIFFMIND" font="tiny" colors={['#bd93f9', '#8be9fd']} />
      </Box>

      <Box borderStyle="double" borderColor="#6272a4" paddingX={2} marginBottom={1} justifyContent="space-between">
        <Text bold color="#f1fa8c">ELITE ENGINEERING DASHBOARD</Text>
        <Text color="#6272a4">{time}</Text>
      </Box>

      <Box flexDirection="row" marginBottom={1}>
        <Box flexDirection="column" width="33%" borderStyle="round" borderColor="#ff5555" padding={1} marginRight={1} alignItems="center">
          <Text bold color="#ff5555">CRITICAL</Text>
          <Text color="white" bold>{stats?.counts.critical || 0}</Text>
        </Box>
        <Box flexDirection="column" width="33%" borderStyle="round" borderColor="#f1fa8c" padding={1} marginRight={1} alignItems="center">
          <Text bold color="#f1fa8c">WARNINGS</Text>
          <Text color="white" bold>{stats?.counts.warning || 0}</Text>
        </Box>
        <Box flexDirection="column" width="33%" borderStyle="round" borderColor="#50fa7b" padding={1} alignItems="center">
          <Text bold color="#50fa7b">SUGGESTIONS</Text>
          <Text color="white" bold>{stats?.counts.suggestion || 0}</Text>
        </Box>
      </Box>

      <Box borderStyle="classic" borderColor="#8be9fd" padding={1} flexDirection="column">
        <Text bold color="#8be9fd">SYSTEM METRICS</Text>
        <Box justifyContent="space-between">
          <Text color="white">Model: {stats?.model || 'N/A'}</Text>
          <Text color="white">Files: {stats?.filesAnalyzed || 0}</Text>
          <Text color="white">Lines: {stats?.linesChanged || 0}</Text>
          <Text color="white">Latency: {stats?.durationMs ? (stats.durationMs / 1000).toFixed(1) : 0}s</Text>
        </Box>
      </Box>

      <Box marginTop={1} justifyContent="space-between">
        <Text dimColor>Elite engineering platform • Fully Local</Text>
        <Text color="#6272a4">Press 'q' to exit</Text>
      </Box>
    </Box>
  );
};
