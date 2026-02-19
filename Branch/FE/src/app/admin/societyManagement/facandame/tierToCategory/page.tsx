"use client";

import {
  Button,
  Group,
  Text,
  Badge,
  Tooltip,
  ActionIcon,
} from "@mantine/core";
import { DataTable, Column } from "@/components/DataTable";
import { AppBreadcrumbs } from "@/components";
import { getRequest } from "@/service";
import { API_PATH } from "@/utils/apiPath";
import { COMMON_MESSAGE } from "@/utils/constants";
import { RouteConfig } from "@/utils/routeConfig";
import { notifications } from "@mantine/notifications";
import { IconPlus, IconEdit, IconTrash, IconX } from "@tabler/icons-react";
import { useEffect, useState } from "react";

// ---- Types ----
interface TierCategoryMapping {
  id: string;
  tierCode: string;
  tierName: string;
  categoryCode: string;
  categoryName: string | null;
  displayOrder: number;
  status: number;
  createdBy: string;
  createdAt: string;
  updatedBy: string;
  updatedAt: string;
}

interface TierCategoryMappingResponse {
  data: TierCategoryMapping[];  // res.data is directly the array
}
// ---------------

const TierToCategory = () => {
  const [mappings, setMappings] = useState<TierCategoryMapping[]>([]);
  const [loading, setLoading] = useState(false);

  const notifyError = (msg: string) =>
    notifications.show({
      title: "Error",
      message: msg,
      color: "red",
      icon: <IconX size={16} />,
    });

  // ----------- Fetch Tier to Category Mappings ----------- //

  const fetchTierCategoryMappings = async () => {
    setLoading(true);
    try {
      const res = (await getRequest(
        API_PATH.GET_TIER_CAT_MAPPING
      )) as TierCategoryMappingResponse;

      setMappings(res?.data ?? []);
    } catch {
      notifyError(COMMON_MESSAGE.TIER_MAPPING_FETCH_FAIL);
    } finally {
      setLoading(false);
    }
  };

  // ------------------------------------------------------- //

  useEffect(() => {
    fetchTierCategoryMappings();
  }, []);

  // ----------- DataTable Columns ----------- //

  const columns: Column<TierCategoryMapping>[] = [
    {
      header: "Tier Name",
      accessor: "tierName",
      width: "20%",
    },
    {
      header: "Category Name",
      accessor: "categoryName",
      width: "25%",
      render: (_value, row) => (
        <Text size="sm" c={row.categoryName ? "dark" : "dimmed"}>
          {row.categoryName ?? "—"}
        </Text>
      ),
    },
    {
      header: "Display Order",
      accessor: "displayOrder",
      width: "10%",
      align: "center",
    },
    {
      header: "Status",
      width: "10%",
      align: "center",
      render: (_value, row) => (
        <Badge
          size="sm"
          radius="xs"
          variant="filled"
          color={row.status === 1 ? "success.5" : "danger.5"}
        >
          {row.status === 1 ? "Active" : "Inactive"}
        </Badge>
      ),
    },
    {
      header: "Actions",
      width: "10%",
      align: "left",
      render: (_value, row) => (
        <Group wrap="nowrap" gap={8}>
          <Tooltip label="Edit Mapping">
            <ActionIcon
              color="blue"
              variant="light"
              radius="md"
              onClick={() => console.log("Edit clicked:", row)}
            >
              <IconEdit size={16} />
            </ActionIcon>
          </Tooltip>

          <Tooltip label="Delete Mapping">
            <ActionIcon
              color="red"
              variant="light"
              radius="md"
              onClick={() => console.log("Delete clicked:", row.id)}
            >
              <IconTrash size={16} />
            </ActionIcon>
          </Tooltip>
        </Group>
      ),
    },
  ];

  // ----------------------------------------- //

  return (
    <>
      <AppBreadcrumbs
        items={[
          { label: "Society Management", path: RouteConfig.SOCIETY_MGT },
          {
            label: "Facility and Amenities",
            path: () => window.history.back(),
          },
          { label: "Tier to Category Mapping" },
        ]}
      />

      <Group justify="space-between" mt="md" mb="sm">
        <Text fw={600} size="lg">
          Tier to Category Mapping
        </Text>
        <Button
          leftSection={<IconPlus size={16} />}
          onClick={() => console.log("Add clicked")}
          color="primary.5"
        >
          Add Mapping
        </Button>
      </Group>

      <DataTable
        data={mappings}
        columns={columns}
        loading={loading}
        pageSize={10}
        totalRecords={mappings.length}
      />
    </>
  );
};

export default TierToCategory;