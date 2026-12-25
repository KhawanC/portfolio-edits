import { Container, Text, Stack } from '@mantine/core';
import Hero from './components/Hero';
import VideoGrid from './components/VideoGrid';
import { videos } from './data';

export default function App() {
  return (
    <Container size="lg" px={{ base: 'md', sm: 'xl' }} py={{ base: 40, sm: 72 }}>
      <Stack gap={48}>
        <Hero />

        <VideoGrid videos={videos} />

        <Text component="footer" ta="center" size="xs" c="dark.3" pt="md">
          © {new Date().getFullYear()} Khawan
        </Text>
      </Stack>
    </Container>
  );
}
