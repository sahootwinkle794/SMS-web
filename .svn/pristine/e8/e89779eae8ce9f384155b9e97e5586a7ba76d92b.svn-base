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
  Skeleton,
  Text,
  Center,
} from "@mantine/core";
import { useState, useMemo, useEffect } from "react";
import {
  IconPlus,
  IconDeviceFloppy,
  IconRotateClockwise,
  IconX,
} from "@tabler/icons-react";
import { RouteConfig } from "@/utils/routeConfig";
import { COMMON_MESSAGE } from "@/utils/constants";
import { IconLayersOff } from "@tabler/icons-react";
import { API_PATH } from "@/utils/apiPath";
import { getRequest } from "@/service";
import {
  AmenityCategory,
  AmenityTier,
} from "@/types/admin/societyManagement/facandame/amenitiesMapping/amenitiesMapping";
import { notifications } from "@mantine/notifications";

interface ApiResponse<T> {
  data: {
    data: T[];
    message: string;
  };
}

interface FlatApiResponse<T> {
  data: T[];
  message: string;
  status: number;
}

interface TierCategory {
  id: string;
  tierCode: string;
  tierName: string;
  categoryCode: string;
  categoryName: string | null;
  displayOrder: number;
  status: number;
  createdBy: string;
  createdAt: string;
  updatedBy: string | null;
  updatedAt: string | null;
}

interface Amenity {
  amenityId: string;
  amenityCode: string;
  amenityName: string;
  description: string;
  iconUrl: string;
  isChargeable: boolean;
  displayOrder: number;
  isActive: boolean;
}

interface AmenityApiResponse {
  data: {
    page: number | null;
    limit: number | null;
    total: number;
    totalPages: number;
    data: Amenity[];
  };
}

const AmenityMapping = () => {
  const [activeTab, setActiveTab] = useState("");
  const [drawerOpened, setDrawerOpened] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [amenityTiers, setAmenityTiers] = useState<AmenityTier[]>([]);
  const [amenityCategories, setAmenityCategories] = useState<AmenityCategory[]>([]);
  const [tierCategories, setTierCategories] = useState<TierCategory[]>([]);
  const [amenities, setAmenities] = useState<Amenity[]>([]);
  const [tiersLoading, setTiersLoading] = useState(true);
  const [tierCategoriesLoading, setTierCategoriesLoading] = useState(false);
  const theme = useMantineTheme();

  const notifyError = (msg: string) =>
    notifications.show({
      title: "Error",
      message: msg,
      color: "red",
      icon: <IconX size={16} />,
    });

  const tabData = useMemo(() => {
    return amenityTiers
      .filter((tier) => tier.status === 1)
      .map((tier) => ({
        value: tier.genCode.toLowerCase(),
        label: tier.genName,
      }));
  }, [amenityTiers]);

  // Derive CommonCategory-compatible list from API response
  const currentCategories = useMemo(() => {
    return tierCategories
      .filter((tc) => tc.status === 1)
      .map((tc) => ({
        title: tc.categoryName || tc.categoryCode,
        description: tc.tierName,
        amenities: [] as string[],
        icon: undefined,
        categoryCode: tc.categoryCode,
        tierCode: tc.tierCode,
        status: tc.status,
      }));
  }, [tierCategories]);

  const formFields: Field[] = [
    {
      name: "amenityCategory",
      label: "Amenity Category",
      type: "select",
      placeholder: "Select category",
      required: true,
      options: amenityCategories
        .filter((cat) => cat.status === 1)
        .map((cat) => ({
          value: cat.genCode,
          label: cat.genName,
        })),
    },
    {
      name: "amenityItems",
      label: "Amenity Items",
      type: "multiselect",
      placeholder: "Select amenity items",
      required: true,
      // Populated from API — active amenities only
      options: amenities
        .filter((a) => a.isActive)
        .map((a) => ({
          value: a.amenityId,
          label: a.amenityName,
        })),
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
    } else {
      console.log("Adding new amenity:", formData);
    }
    setDrawerOpened(false);
    setEditMode(false);
    setEditingCategory(null);
  };

  const handleEdit = (category: any, tabValue: string) => {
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
  };

  const handleReset = () => {
    console.log("Resetting to default configuration...");
  };

  useEffect(() => {
    handleTierFetch();
    handleCategoryFetch();
    getAmenities();
  }, []);

  // Re-fetch tier categories whenever the active tab changes
  useEffect(() => {
    if (!activeTab) return;
    getTierCategories(activeTab.toUpperCase());
  }, [activeTab]);

  const getTierCategories = async (tierCode: string) => {
    setTierCategoriesLoading(true);
    try {
      const res = (await getRequest(
        `${API_PATH.GET_TIER_CAT_MAPPING}?tierCode=${tierCode}`,
      )) as FlatApiResponse<TierCategory>;
      const data: TierCategory[] = res?.data || [];
      setTierCategories(data);
      return data;
    } catch (error) {
      notifyError(COMMON_MESSAGE.DATA_FETCH_FAIL);
      console.error("Error fetching tier categories:", error);
      setTierCategories([]);
      return [];
    } finally {
      setTierCategoriesLoading(false);
    }
  };

  const handleTierFetch = async () => {
    setTiersLoading(true);
    try {
      const res = (await getRequest(
        `${API_PATH.GET_GEN_CODE}?groupCode=AMENITY_TIER`,
      )) as ApiResponse<AmenityTier>;
      const tiers: AmenityTier[] = res?.data?.data ?? [];
      setAmenityTiers(tiers);
      const firstActive = tiers.find((t) => t.status === 1);
      if (firstActive) {
        setActiveTab(firstActive.genCode.toLowerCase());
      }
    } catch (error) {
      notifyError(COMMON_MESSAGE.DATA_FETCH_FAIL);
      console.error("Error fetching tier data:", error);
    } finally {
      setTiersLoading(false);
    }
  };

  const getAmenities = async () => {
    try {
      const res = (await getRequest(
        API_PATH.GET_AMENITY,
      )) as AmenityApiResponse;
      // Response shape: { data: { data: Amenity[], total, ... } }
      const data: Amenity[] = res?.data?.data || [];
      setAmenities(data);
      return data;
    } catch (error) {
      notifyError(COMMON_MESSAGE.DATA_FETCH_FAIL);
      console.error("Error fetching amenities:", error);
      return [];
    }
  };

  const handleCategoryFetch = async () => {
    try {
      const res = (await getRequest(
        `${API_PATH.GET_GEN_CODE}?groupCode=AMENITY_CATEGORY`,
      )) as ApiResponse<AmenityCategory>;
      const categories: AmenityCategory[] = res?.data?.data ?? [];
      setAmenityCategories(categories);
    } catch (error) {
      notifyError(COMMON_MESSAGE.DATA_FETCH_FAIL);
      console.error("Error fetching amenity categories:", error);
    }
  };

  // Compute initialValues for edit mode, resolving genCode from names
  const editInitialValues = useMemo(() => {
    if (!editMode || !editingCategory) return undefined;

    const categoryGenCode =
      amenityCategories.find(
        (c) => c.genName.toLowerCase() === editingCategory.title?.toLowerCase(),
      )?.genCode || "";

    return {
      amenityCategory: categoryGenCode,
      amenityItems: editingCategory.amenities || [],
      status: editingCategory.status === 0 ? "inactive" : "active",
    };
  }, [editMode, editingCategory, amenityCategories]);

  return (
    <>
      <AppBreadcrumbs
        items={[
          { label: "Society Management", path: RouteConfig.SOCIETY_MGT },
          {
            label: "Facilities & Amenities",
            path: () => window.history.back(),
          },
          { label: "Amenity Mapping" },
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
            disabled={tiersLoading}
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
            {tierCategoriesLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} height={120} radius="lg" />
              ))
            ) : currentCategories.length === 0 ? (
              <Paper
                radius="lg"
                p="xl"
                bg="white"
                shadow="sm"
                bd={`1px dashed ${theme.colors.gray[3]}`}
              >
                <Center py="xl">
                  <Stack align="center" gap="sm">
                    <IconLayersOff
                      size={48}
                      color={theme.colors.gray[4]}
                      strokeWidth={1.5}
                    />
                    <Text fw={600} size="lg" c="gray.6">
                      No Categories Mapped
                    </Text>
                    <Text size="sm" c="gray.4" ta="center" maw={340}>
                      There are no amenity categories mapped to this tier yet.
                      Click <strong>Map Amenities</strong> to get started.
                    </Text>
                  </Stack>
                </Center>
              </Paper>
            ) : (
              currentCategories.map((category, index) => (
                <CommonCategory
                  key={`${activeTab}-${category.categoryCode}-${index}`}
                  title={category.title}
                  description={category.description}
                  amenities={category.amenities}
                  onEdit={() => handleEdit(category, activeTab)}
                />
              ))
            )}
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
          Map Amenities
        </Button>

        {/* Drawer Form */}
        <DrawerForm
          opened={drawerOpened}
          onClose={handleCloseDrawer}
          title={editMode ? "Edit Amenity Category" : "Add Custom Amenity"}
          fields={formFields}
          onSubmit={handleFormSubmit}
          initialValues={editInitialValues}
        />
      </Container>
    </>
  );
};

export default AmenityMapping;