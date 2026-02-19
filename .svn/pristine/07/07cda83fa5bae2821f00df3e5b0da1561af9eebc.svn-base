'use client';
import {
  Box,
  Checkbox,
  Divider,
  Flex,
  Grid,
  Paper,
  Pill,
  Switch,
  Text,
  Title,
  ActionIcon,
  useMantineTheme,
} from "@mantine/core";
import { useState } from "react";

const CommonCategory = ({
  title,
  description,
  amenities,
  icon,
  future = false,
  onEdit,
}: {
  title: string;
  description?: string;
  amenities: string[];
  icon?: string;
  future?: boolean;
  onEdit?: () => void;
}) => {
  const [enabled, setEnabled] = useState(!future);
  const [selectedAmenities, setSelectedAmenities] = useState<
    Record<string, boolean>
  >(Object.fromEntries(amenities.map((a) => [a, false])));

  const theme = useMantineTheme();

  const handleCheckboxChange = (amenity: string, checked: boolean) => {
    setSelectedAmenities((prev) => ({
      ...prev,
      [amenity]: checked,
    }));
  };

  return (
    <Paper
      radius="lg"
      p="xl"
      bg="white"
      bd={`1px solid ${theme.colors.primary[2]}`}
      style={{
        boxShadow: enabled ? "3px 3px 3px rgba(0, 0, 0, 0.3)" : "none",
      }}
    >
      <Flex justify="space-between" align="flex-start" mb="lg">
        <Flex align="flex-start" gap="md">
          {icon && 
          <Box
            style={{
              background: enabled ? "#eff6ff" : "#f3f4f6",
              padding: "8px",
              border: `1px solid ${enabled ? "#e0e7ff" : "#d1d5db"}`,
            }}
          >
            <Text size="xl">{icon}</Text>
          </Box>
          }
          <Box>
            <Title order={3} size="h4" fw={600} mb={4}>
              {title}
            </Title>
            {description && (
              <Text size="sm" c="dimmed">
                {description}
              </Text>
            )}
          </Box>
        </Flex>

        <Flex align="center" gap="sm">
          <ActionIcon
            variant="light"
            color="primary.5"
            size="lg"
            onClick={() => {
              console.log("Edit button clicked");
              onEdit?.();
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </ActionIcon>
          <Switch
            size="lg"
            checked={enabled}
            onChange={(event) => setEnabled(event.currentTarget.checked)}
            color="primary.5"
            onLabel="ON"
            offLabel="OFF"
          />
        </Flex>
      </Flex>

      <Divider mb="lg" color="gray.2" />

      {amenities.length === 0 ? (
        // Empty state — no amenities mapped to this category yet
        <Flex
          direction="column"
          align="center"
          justify="center"
          gap="xs"
          py="xl"
          style={{
            border: `1.5px dashed ${theme.colors.gray[3]}`,
            borderRadius: theme.radius.md,
            background: "#f9fafb",
          }}
        >
          <Text size="xl">📭</Text>
          <Text fw={500} size="sm" c="gray.6">
            No amenities mapped yet
          </Text>
          <Text size="xs" c="gray.4" ta="center" maw={260}>
            Click the edit button above to assign amenities to this category.
          </Text>
        </Flex>
      ) : (
        <Grid gutter="md">
          {amenities.map((amenity) => (
            <Grid.Col span={{ base: 12, sm: 6, md: 4, lg: 3 }} key={amenity}>
              <Paper
                withBorder
                radius="md"
                p="md"
                style={{
                  background: enabled ? "white" : "#f9fafb",
                  border: `1px solid ${enabled ? "#e0e7ff" : "#d1d5db"}`,
                  transition: "all 0.2s ease",
                  cursor: enabled ? "pointer" : "default",
                  boxShadow: enabled ? "1px 1px 3px rgba(0, 0, 0, 0.3)" : "none",
                }}
                onClick={() => {
                  if (enabled) {
                    handleCheckboxChange(
                      amenity,
                      !(selectedAmenities[amenity] || false)
                    );
                  }
                }}
              >
                <Flex justify="space-between" align="center">
                  <Flex align="center" gap="sm">
                    <Checkbox
                      label={
                        <Text fw={500} size="sm">
                          {amenity}
                        </Text>
                      }
                      color="primary.5"
                      checked={selectedAmenities[amenity] || false}
                      disabled={!enabled}
                      onChange={(event) =>
                        handleCheckboxChange(amenity, event.currentTarget.checked)
                      }
                      onClick={(e) => e.stopPropagation()}
                      size="md"
                      styles={{
                        root: {
                          cursor: enabled ? "pointer" : "default",
                        },
                        input: {
                          cursor: enabled ? "pointer" : "default",
                        },
                        label: {
                          cursor: enabled ? "pointer" : "default",
                        },
                      }}
                    />
                  </Flex>
                  {future ? (
                    <Pill size="sm" style={{ background: "#fef3c7", color: "#92400e" }}>
                      Optional
                    </Pill>
                  ) : (
                    <Pill size="sm" style={{ background: "#10b981", color: "white" }}>
                      Included
                    </Pill>
                  )}
                </Flex>
              </Paper>
            </Grid.Col>
          ))}
        </Grid>
      )}

      {/* Only show the disabled hint when there are actually amenities to manage */}
      {!enabled && amenities.length > 0 && (
        <Text c="dimmed" size="sm" mt="lg" ta="center">
          Enable this category to manage amenities
        </Text>
      )}
    </Paper>
  );
};

export default CommonCategory;