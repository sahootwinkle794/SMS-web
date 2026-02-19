"use client";

import {
  Button,
  Group,
  Text,
  Badge,
  Tooltip,
  ActionIcon,
  useMantineTheme,
} from "@mantine/core";
import AmenitySetupModalForm from "./ModalForm";
import { DataTable, Column } from "@/components/DataTable";
import { AppBreadcrumbs } from "@/components";
import {
  getRequest,
  postRequest,
  patchRequest,
  deleteRequest,
} from "@/service";
import { API_PATH } from "@/utils/apiPath";
import { COMMON_MESSAGE } from "@/utils/constants";
import { RouteConfig } from "@/utils/routeConfig";
import { notifications } from "@mantine/notifications";
import { IconPlus, IconEdit, IconTrash, IconX } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import {
  AmenityItem,
  AmenityApiResponse,
  FormState,
} from "@/types/admin/societyManagement/amenitySetup/amenitySetup";

const AmenitySetup = () => {
  const [amenities, setAmenities] = useState<AmenityItem[]>([]);
  const [loading, setLoading] = useState(false);

  const [opened, setOpened] = useState(false);
  const [editing, setEditing] = useState<AmenityItem | null>(null);
  const theme = useMantineTheme();

  const [form, setForm] = useState<FormState>({
    amenityCode: "",
    amenityName: "",
    description: "",
    iconUrl: "",
    isActive: true,
  });

  const notifyError = (msg: string) =>
    notifications.show({
      title: "Error",
      message: msg,
      color: "red",
      icon: <IconX size={16} />,
    });

  const notifySuccess = (msg: string) =>
    notifications.show({
      title: "Success",
      message: msg,
      color: "green",
    });

  //-----------Fetch Amenity Details-----------//

  const fetchAmenityDetails = async () => {
    setLoading(true);
    try {
      const res = (await getRequest(
        API_PATH.GET_AMENITY,
      )) as AmenityApiResponse;

      setAmenities(res?.data?.data ?? []);
    } catch {
      notifyError(COMMON_MESSAGE.AMENITY_FETCH_FAIL);
    } finally {
      setLoading(false);
    }
  };
  //-----------------------------------------//

  useEffect(() => {
    fetchAmenityDetails();
  }, []);

  //-----------Submit Add/Edit-----------//

  const handleSubmit = async (formData: FormState) => {
    try {
      if (editing) {
        await patchRequest(
          `${API_PATH.UPDATE_AMENITY}/${editing.amenityId}`,
          formData, // Use formData from modal instead of parent's form state
        );
        notifySuccess(COMMON_MESSAGE.AMENITY_UPDATE);
      } else {
        await postRequest(API_PATH.POST_AMENITY, formData); // Use formData from modal
        notifySuccess(COMMON_MESSAGE.AMENITY_ADDED);
      }

      setOpened(false);
      setEditing(null);
      fetchAmenityDetails();
    } catch (error) {
      notifyError(COMMON_MESSAGE.OPERATION_FAILED);
      throw error;
    }
  };

  //-------------------------------------------//

  //-----------Delete-----------//

  const handleDelete = async (id: string) => {
    try {
      await deleteRequest(`${API_PATH.DELETE_AMENITY}/${id}`);
      notifySuccess(COMMON_MESSAGE.AMENITY_DELETED);
      fetchAmenityDetails();
    } catch {
      notifyError("Delete failed");
    }
  };

  //-------------------------------------------//

  const handleEditClick = (row: AmenityItem) => {
    setEditing(row);
    setOpened(true);
  };

  const handleAddClick = () => {
    setEditing(null);
    setOpened(true);
  };

  //-----------DataTable Columns-----------//

  const columns: Column<AmenityItem>[] = [
    {
      header: "Amenity Code",
      accessor: "amenityCode",
      width: "8%",
      render: (_value, row) => (
        <Badge variant="dot" color="primary.5" size="sm">
          {row.amenityCode}
        </Badge>
      ),
    },
    {
      header: "Amenity Name",
      accessor: "amenityName",
      width: "10%",
    },
    {
      header: "Description",
      accessor: "description",
      width: "20%",
    },
    // {
    //   header: "Icon Url",
    //   accessor: "iconUrl",
    //   width: "6%",
    // },
    {
      header: "Status",
      width: "6%",
      align: "center",
      render: (_value, row) => (
        <Badge
          size="sm"
          radius="xs"
          variant="filled"
          color={row.isActive ? "success.5" : "danger.5"}
        >
          {row.isActive ? "Active" : "Inactive"}
        </Badge>
      ),
    },
    {
      header: "Actions",
      width: "5%",
      align: "left",
      render: (_value, row) => (
        <Group wrap="nowrap" gap={8}>
          {/* EDIT */}
          <Tooltip label="Edit Amenity">
            <ActionIcon
              color="blue"
              variant="light"
              radius="md"
              onClick={() => handleEditClick(row)}
            >
              <IconEdit size={16} />
            </ActionIcon>
          </Tooltip>

          {/* DELETE */}
          <Tooltip label="Delete Amenity">
            <ActionIcon
              color="red"
              variant="light"
              radius="md"
              onClick={() => handleDelete(row.amenityId)}
            >
              <IconTrash size={16} />
            </ActionIcon>
          </Tooltip>
        </Group>
      ),
    },
  ];

  return (
    <>
      <AppBreadcrumbs
        items={[
          { label: "Society Management", path: RouteConfig.SOCIETY_MGT },
          { label: "Facilities & Amenities", path: () => window.history.back(), },
          { label: "Amenity Setup" },
        ]}
      />

      <Group justify="space-between" mt="md" mb="sm">
        <Text fw={600} size="lg">
          Amenity Setup
        </Text>
        <Button
          leftSection={<IconPlus size={16} />}
          onClick={() => {
            setEditing(null);
            setForm({
              amenityCode: "",
              amenityName: "",
              description: "",
              iconUrl: "",
              isActive: true,
            });
            setOpened(true);
          }}
          color="primary.5"
        >
          Add Amenity
        </Button>
      </Group>

      <DataTable
        data={amenities}
        columns={columns}
        loading={loading}
        pageSize={10}
        totalRecords={amenities.length}
      />

      {/* Add/Edit Modal */}
      <AmenitySetupModalForm
        opened={opened}
        editing={editing}
        onClose={() => {
          setOpened(false);
          setEditing(null);
        }}
        onSubmit={handleSubmit}
      />
    </>
  );
};

export default AmenitySetup;
