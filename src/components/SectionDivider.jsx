import { Divider, Text } from '@mantine/core';

export default function SectionDivider({ label, delay = 200 }) {
  return (
    <Divider
      className="rise"
      style={{ animationDelay: `${delay}ms` }}
      color="dark.4"
      labelPosition="center"
      label={
        <Text size="xs" tt="uppercase" fw={500} c="dark.2" style={{ letterSpacing: '0.2em' }}>
          {label}
        </Text>
      }
    />
  );
}
