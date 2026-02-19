"use client";

import { Container, Grid, Stack, Box, Title, Button } from "@mantine/core";
import ServiceItem from "../ui/ServiceItem";
import { SERVICES, COLORS } from "../../constants";

export default function ServicesSection() {
  return (
    <Box
      className="service"
      id="services"
      py={80}
      style={{
        background: `linear-gradient(135deg, ${COLORS.primaryDark} 0%, ${COLORS.primaryDarker} 100%)`,
        position: "relative",
      }}
    >
      <Container size="xl">
        <Grid gutter={60} align="center">
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Stack gap="xl">
              <Title order={2} size={42} fw={900} c="white">
                WHO WE SERVE ?
              </Title>
              <Stack gap="lg">
                {SERVICES.map((service, index) => (
                  <ServiceItem key={index} service={service} />
                ))}
              </Stack>
              <Button
                size="lg"
                style={{ backgroundColor: COLORS.accent, width: "fit-content" }}
              >
                Learn More
              </Button>
            </Stack>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Box
              style={{
                position: "relative",
                height: 400,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Box
                style={{
                  width: 300,
                  height: 300,
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(230, 57, 70, 0.3) 0%, transparent 70%)",
                }}
              />
            </Box>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}
