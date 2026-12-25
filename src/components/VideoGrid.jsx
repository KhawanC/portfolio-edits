import { SimpleGrid, Stack, Box } from '@mantine/core';
import SectionDivider from './SectionDivider';
import VideoCard from './VideoCard';

export default function VideoGrid({ videos }) {
  // Only one video plays at a time
  const handlePlay = (e) => {
    document.querySelectorAll('video').forEach((v) => {
      if (v !== e.currentTarget) v.pause();
    });
  };

  const vertical = videos.filter((v) => !v.horizontal);
  const horizontal = videos.filter((v) => v.horizontal);

  // With fewer than 4 vertical videos, shrink and center the row instead of leaving empty columns
  const columns = Math.min(vertical.length, 4);

  return (
    <Box component="section" aria-label="Videos">
      <Stack gap={48}>
        {vertical.length > 0 && <SectionDivider label="Short videos" />}

        {vertical.length > 0 && (
          <SimpleGrid
            cols={{ base: 1, xs: Math.min(columns, 2), md: columns }}
            spacing={{ base: 'lg', md: 'md' }}
            verticalSpacing={{ base: 32, md: 'md' }}
            maw={{ base: 360, xs: columns === 1 ? 360 : '100%', md: columns < 4 ? columns * 320 : '100%' }}
            mx="auto"
            w="100%"
          >
            {vertical.map((video, i) => (
              <VideoCard key={video.title} {...video} index={i} onPlay={handlePlay} />
            ))}
          </SimpleGrid>
        )}

        {horizontal.length > 0 && (
          <SectionDivider label="Long videos" delay={300 + vertical.length * 80} />
        )}

        {horizontal.length > 0 && (
          <Stack gap={32}>
            {horizontal.map((video, i) => (
              <VideoCard
                key={video.title}
                {...video}
                index={vertical.length + i}
                onPlay={handlePlay}
              />
            ))}
          </Stack>
        )}
      </Stack>
    </Box>
  );
}
