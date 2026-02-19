"use client";

import { AppBreadcrumbs, CommonCategory } from "@/components";
import { DrawerForm } from "@/components";
import { Field } from "@/components/DrawerForm/DrawerForm";
import {
  Box,
  Container,
  Button,
  useMantineTheme,
  Paper,
  SegmentedControl,
  Stack,
  Group,
} from "@mantine/core";
import { useState, useMemo } from "react";
import { IconPlus, IconDeviceFloppy, IconRotateClockwise } from "@tabler/icons-react";
import { RouteConfig } from "@/utils/routeConfig";
import {
  AMENITY_TABS,
  getAmenityTypes,
  getAmenityCategories,
  getAllAmenityItems,
} from "@/utils/constants";

const AmenityMapping = () => {
  const [activeTab, setActiveTab] = useState("core");
  const [drawerOpened, setDrawerOpened] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const theme = useMantineTheme();

  // Get current tab's categories
  const currentCategories = useMemo(() => {
    const tab = AMENITY_TABS.find((t) => t.value === activeTab);
    return tab?.categories || [];
  }, [activeTab]);

  // Generate segmented control data from constants
  const tabData = useMemo(() => {
    return AMENITY_TABS.map((tab) => ({
      value: tab.value,
      label: tab.label,
    }));
  }, []);

  // Form fields - same for both add and edit
  const formFields: Field[] = [
    {
      name: "amenityType",
      label: "Amenity Type",
      type: "select",
      placeholder: "Select amenity type",
      required: true,
      options: getAmenityTypes(),
    },
    {
      name: "amenityCategory",
      label: "Amenity Category",
      type: "select",
      placeholder: "Select category",
      required: true,
      options: getAmenityCategories(),
    },
    {
      name: "amenityItems",
      label: "Amenity Items",
      type: "multiselect",
      placeholder: "Select amenity items",
      required: true,
      options: getAllAmenityItems(),
    },
    {
      name: "status",
      label: "Status",
      type: "select",
      placeholder: "Select status",
      required: true,
      options: [
        { value: "active", label: "Active" },
        { value: "inactive", label: "Inactive" },
      ],
    },
  ];

  const handleFormSubmit = (formData: Record<string, any>) => {
    if (editMode) {
      console.log("Updating category:", editingCategory, "with data:", formData);
      // TODO: Add your API call here to update the category
    } else {
      console.log("Adding new amenity:", formData);
      // TODO: Add your API call here to save the custom amenity
    }
    setDrawerOpened(false);
    setEditMode(false);
    setEditingCategory(null);
  };

  const handleEdit = (category: any, tabValue: string) => {
    console.log("Edit amenity category:", category, "from tab:", tabValue);
    setEditingCategory({ ...category, tabValue });
    setEditMode(true);
    setDrawerOpened(true);
  };

  const handleAddNew = () => {
    setEditMode(false);
    setEditingCategory(null);
    setDrawerOpened(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpened(false);
    setEditMode(false);
    setEditingCategory(null);
  };

  const handleSave = () => {
    console.log("Saving amenities configuration...");
    // TODO: Add your save logic here
  };

  const handleReset = () => {
    console.log("Resetting to default configuration...");
    // TODO: Add your reset logic here
  };

  return (
    <>
      <AppBreadcrumbs
        items={[
          { label: "Society Management", path: RouteConfig.SOCIETY_MGT },
          { label: "Facilities & Amenities" },
        ]}
      />
      <Container size="xl" pt="md">
        {/* Tab Navigation */}
        <Paper
          radius="lg"
          p="md"
          mb="lg"
          bg="white"
          shadow="md"
          bd={`1px solid ${theme.colors.primary[1]}`}
        >
          <SegmentedControl
            value={activeTab}
            onChange={setActiveTab}
            data={tabData}
            fullWidth
            radius="md"
            size="md"
            color="primary.5"
            bd={`1px solid ${theme.colors.primary[1]}`}
          />
        </Paper>

        {/* Save and Reset Buttons */}
        <Group justify="flex-end" mb="lg">
          <Button
            variant="outline"
            color="gray"
            leftSection={<IconRotateClockwise size={18} />}
            onClick={handleReset}
          >
            Reset
          </Button>
          <Button
            color="primary.5"
            leftSection={<IconDeviceFloppy size={18} />}
            onClick={handleSave}
          >
            Save Changes
          </Button>
        </Group>

        {/* Category Cards */}
        <Box>
          <Stack gap="lg">
            {currentCategories.map((category, index) => (
              <CommonCategory
                key={`${activeTab}-${index}`}
                title={category.title}
                description={category.description}
                amenities={category.amenities}
                icon={category.icon}
                onEdit={() => handleEdit(category, activeTab)}
              />
            ))}
          </Stack>
        </Box>

        {/* Floating Action Button */}
        <Button
          leftSection={<IconPlus size={20} />}
          radius="xl"
          size="md"
          style={{
            position: "fixed",
            bottom: 32,
            right: 32,
            zIndex: 100,
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
          }}
          color="primary.5"
          onClick={handleAddNew}
        >
          Add Custom Amenity
        </Button>

        {/* Drawer Form */}
        <DrawerForm
          opened={drawerOpened}
          onClose={handleCloseDrawer}
          title={editMode ? "Edit Amenity Category" : "Add Custom Amenity"}
          fields={formFields}
          onSubmit={handleFormSubmit}
          initialValues={editMode && editingCategory ? {
            amenityType: editingCategory.tabValue || "",
            amenityCategory: editingCategory.title || "",
            amenityItems: editingCategory.amenities || [],
            status: "active",
          } : undefined}
        />
      </Container>
    </>
  );
};

export default AmenityMapping;