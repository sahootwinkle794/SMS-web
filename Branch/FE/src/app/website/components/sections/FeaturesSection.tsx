"use client";

import { Container, Grid, Box, Stack, Title } from "@mantine/core";
import SectionHeader from "../ui/SectionHeader";
import FeatureCard from "../ui/FeatureCard";
import { FEATURES, COLORS } from "../../constants";

export default function FeaturesSection() {
  return (
    <Box
      className="feature"
      id="features"
      py={80}
      style={{ backgroundColor: COLORS.lightBg }}
    >
      <Container size="xl">
        <Grid>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Stack gap="xl">
              <Title order={2} fw={100} className="feature-title">
                Why SMS?
              </Title>
            </Stack>
          </Grid.Col>
        </Grid>
        <SectionHeader
          subtitle="Why SMS?"
          highlightedText="Three Experiences."
          title="Zero Complexity."
        />

        <Grid gutter={40}>
          {FEATURES.map((feature, index) => (
            <Grid.Col key={index} span={{ base: 12, sm: 4 }}>
              <FeatureCard feature={feature} />
            </Grid.Col>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
