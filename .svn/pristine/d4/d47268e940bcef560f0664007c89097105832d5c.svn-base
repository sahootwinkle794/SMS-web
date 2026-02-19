"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActionIcon,
  Affix,
  Badge,
  Box,
  Button,
  Group,
  Select,
  Stack,
  Text,
  TextInput,
  Tooltip,
} from "@mantine/core";
import { IconEdit, IconPlus, IconSearch, IconTrash } from "@tabler/icons-react";
import { AppBreadcrumbs } from "@/components";
import { RouteConfig } from "@/utils/routeConfig";
import { DataTable } from "@/components/DataTable";
import { DrawerForm } from "@/components/DrawerForm";
import { FieldsetConfig } from "@/components/DrawerForm/DrawerForm";
import { getRequest, postRequest } from "@/service";
import { API_PATH } from "@/utils/apiPath";
import { notifications } from "@mantine/notifications";
import {
  AddSocietyPayload,
  SocietyApiResponse, SocietyItem, SocietyMasterItem, StateMasterApiResponse, DistrictMasterApiResponse
} from "@/types/admin/societyManagement/newSociety/newSociety"; import {
  PackageApiResponse, PackageItem
} from "@/types/admin/societyManagement/packageSetup/packageSetup";
import { useSocietyLevels } from "@/hooks/useSocietyLevels";
import { STATUS_OPTIONS } from "@/utils/constants";


const RECORDS_PER_PAGE = 10;

const NewSociety = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [drawerOpened, setDrawerOpened] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedSociety, setSelectedSociety] = useState<any>(null);
  const [societyData, setSocietyData] = useState<SocietyItem[]>([]);
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [stateData, setStateData] = useState<SocietyMasterItem[]>([]);
  const [districtData, setDistrictData] = useState<DistrictMasterItem[]>([]);

  // --------------------Mock Data & Configurations--------------------
  const { levels } = useSocietyLevels();

  const packageOptions = packages.map((level) => ({
    value: level?.id,
    label: level?.packageName,
  }));

  const fetchPackage = useCallback(async () => {
    setLoading(true);
    try {
      const payload = {
        search: "",
        page: "1",
        limit: "100",
        sortBy: "created_at",
        sortOrder: "DESC",
      };

      const response = await getRequest<PackageApiResponse>(
        API_PATH.GET_PACKAGE,
        payload
      );
      const responseData = response?.data?.data;
      setPackages(responseData);
    } catch (err) {
      console.error(err);
      notifications.show({
        title: "Error!",
        message: "Failed to load roles",
        color: "red",
      });
    } finally {
      setLoading(false); // 🔹 STOP loader (IMPORTANT)
    }
  }, []);


  const stateOptions = stateData.map((state) => ({
    label: state.stateName,
    value: state.stateCode.toString(),
  }));

  const districtOptions = useMemo(() => {
    return districtData.map((district) => ({
      label: district.districtName,
      value: district.districtCode.toString(),
    }));
  }, [districtData]);


  const getDistrictMaster = useCallback(async (stateCode: number) => {
    try {
      const response = await getRequest<DistrictMasterApiResponse>(
        `${API_PATH.GET_DISTRICT_MASTER}/${stateCode}`
      );
      console.log("response%%%", response)
      setDistrictData(response.data);
    } catch (err) {
      console.error(err);
    }
  }, []);


  const getStateMaster = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getRequest<StateMasterApiResponse>(
        API_PATH.GET_STATE_MASTER,
      );
      console.log("response?.data", response?.data)
      setStateData(response?.data)
    } catch (err) {
      console.error(err);
      notifications.show({
        title: "Error!",
        message: "Failed to load roles",
        color: "red",
      });
    } finally {
      setLoading(false); // 🔹 STOP loader (IMPORTANT)
    }
  }, []);

  useEffect(() => {
    fetchPackage();
    getStateMaster();
  }, [fetchPackage]);

  const levelOptions = levels.map((level) => ({
    value: level?.societyLevelId,
    label: level?.levelName,
  }));

  const getLevelCode = (societyLevelId: string): string => {
    const level = levels.find((l) => l.societyLevelId === societyLevelId);
    return level?.levelCode || "";
  };

  const transformToPayload = (values: any): AddSocietyPayload => {
    const numberOfBlocks = values.blocks?.length || 0;
    const blocks = values.blocks?.map((block: any) => ({
      blockName: block.blockName || "",
      numberOfBuildings: Number(block.numberOfBuildings) || 0,
      numberOfFloors: Number(block.numberOfFloors) || 0,
      totalFlats: Number(block.totalFlats) || 0,
      parkingSlots: Number(block.parkingSlots) || 0,
    })) || [];

    // Get levelCode from societyLevelId
    const societyLevelCode = getLevelCode(values.societyLevelId);

    const payload: AddSocietyPayload = {
      societyName: values.societyName,
      societyCode: values.societyCode,
      registrationNumber: values.registrationNumber,
      societyType: values.societyType?.toUpperCase(),
      societyLevelId: values.societyLevelId,
      societyLevelCode: societyLevelCode,
      establishmentYear: Number(values.establishmentYear),
      totalArea: Number(values.totalArea) || 0,
      numberOfBlocks: numberOfBlocks,
      blocks: blocks,
      addressLine1: values.addressLine1,
      areaLocality: values.areaLocality,
      city: values.city,
      districtCode: values.districtCode,
      stateCode: values.stateCode,
      pincode: values?.pincode?.toString(),
      landmark: values.landmark,
      adminName: values.adminName,
      adminMobile: values.adminMobile,
      adminEmail: values.adminEmail,
      packageId: values.packageId,
      status: Number(values.status) || 1,
    };

    return payload;
  };

  const createSociety = async (payload: AddSocietyPayload) => {
    try {
      const response = await postRequest(
        API_PATH.GET_SOCITIES,
        payload
      );

      notifications.show({
        title: "Success",
        message: "Society created successfully",
        color: "green",
      });

      return response;
    } catch (error: any) {
      notifications.show({
        title: "Error",
        message: error?.response?.data?.message || "Failed to create society",
        color: "red",
      });

      throw error;
    }
  };

  const mapSocietyToForm = (data: any) => {
    return {
      societyName: data.societyName,
      societyCode: data.societyCode,
      registrationNumber: data.registrationNumber,
      totalArea: data.totalArea,
      establishmentYear: data.establishmentYear.Number(),
      societyType: data.societyType?.toLowerCase(),
      societyLevelId: data.societyLevelId?.toLowerCase(),
      addressLine1: data.addressLine1,
      areaLocality: data.areaLocality,
      stateCode: data.stateCode?.toLowerCase(),
      districtCode: data.districtCode,
      city: data.city,
      pincode: data.pincode,
      landmark: data.landmark,
      adminName: data.adminName,
      adminMobile: data.adminMobile,
      adminEmail: data.adminEmail,
      packageId: data.packageId,
      status: data.status?.toLowerCase(),
      blocks: [
        {
          blockName: data.blockName,
          numberOfBuildings: data.numberOfBuildings,
          numberOfFloors: data.numberOfFloors,
          totalFlats: data.totalFlats,
          parkingSlots: data.parkingSlots,
        },
      ],
    };
  };

  const fetchSocietyById = async (id: string) => {
    try {
      const response = await getRequest<any>(
        `${API_PATH.GET_SOCITIES}/${id}`
      );

      return response?.data?.data;
    } catch (error) {
      notifications.show({
        title: "Error",
        message: "Failed to fetch society details",
        color: "red",
      });
    }
  };


  /* ================= DATA FETCH (EFFECT) ================= */

  const fetchSocietyDetails = useCallback(async () => {
    setLoading(true); // 🔹 START loader
    try {
      const payload = {
        search: " ",
        page: currentPage,
        limit: RECORDS_PER_PAGE,
        sortBy: "createdAt",
        sortOrder: "DESC",
      };

      const response = await getRequest<SocietyApiResponse>(
        API_PATH.GET_SOCITIES,
        payload
      );
      setSocietyData(response?.data?.data)
      console.log("response", response?.data?.data)
    } catch (err) {
      console.error(err);
      notifications.show({
        title: "Error!",
        message: "Failed to load roles",
        color: "red",
      });
    } finally {
      setLoading(false); // 🔹 STOP loader (IMPORTANT)
    }
  }, [currentPage]);

  useEffect(() => {
    fetchSocietyDetails();
  }, [fetchSocietyDetails]);


  /* ------------------ TABLE COLUMNS ------------------ */
  const columns = [
    {
      header: "Sl No",
      accessor: "id",
      align: "center",
      width: "7%",
      render: (_: any, __: any, index: number) => (
        <Text size="sm">
          {(currentPage - 1) * RECORDS_PER_PAGE + index + 1}
        </Text>
      ),
    },
    {
      header: "Actions",
      accessor: "actions",
      align: "center",
      width: "10%",
      render: (_: any, row: any) => (
        <>
          {/* EDIT */}
          <Tooltip label="Edit Society">
            <ActionIcon
              color="blue"
              variant="light"
              radius="md"
              onClick={async () => {
                setEditMode(true);
                setLoading(true);

                const data = await fetchSocietyById(row.societyId);

                if (data) {
                  setSelectedSociety(data);
                  setDrawerOpened(true);
                }

                setLoading(false);
              }}

            >
              <IconEdit size={16} />
            </ActionIcon>
          </Tooltip>

          {/* DELETE */}
          <Tooltip label="Delete Society">
            <ActionIcon
              color="red"
              variant="light"
              radius="md"
              onClick={() => {
                console.log("Delete society:", row);
                // later: open confirmation modal
              }}
            >
              <IconTrash size={16} />
            </ActionIcon>
          </Tooltip>
        </>
      ),
    },
    {
      header: "Society Name",
      accessor: "societyName",
      align: "left",
    },
    {
      header: "Society Code",
      accessor: "societyCode",
      align: "left",
    },
    {
      header: "Level",
      accessor: "societyLevel",
      align: "left",
    },
    {
      header: "Status",
      width: "10%",
      align: "center",
      accessor: "status",
      render: (value: number) => {
        const isActive = value === 1;

        return (
          <Badge
            size="sm"
            radius="xs"
            variant="filled"
            color={isActive ? "green" : "red"}
          >
            {isActive ? "Active" : "Inactive"}
          </Badge>
        );
      },
    },
  ];

  /* ------------------ FIELDSET CONFIGURATION ------------------ */
  const fieldsetConfigs: FieldsetConfig[] = [
    {
      id: "basicInfo",
      legend: "Basic Society Information",
      description: "Core identification details of the society",
    },
    {
      id: "location",
      legend: "Location Details",
      description: "Address and geographical information",
    },
    {
      id: "building",
      legend: "Building & Unit Information",
      description: "Structural details of the society",
      isMultipleEntry: true,           //  Enable multiple entry
      multipleEntryKey: "blocks", //  Key for the array in form values
    }
    ,
    {
      id: "adminInfo",
      legend: "Society Admin (Primary Contact)",
      description: "Primary administrative contact details",
    },
    {
      id: "status",
      legend: "Status & Control",
      description: "Society lifecycle and control settings",
    },
  ];

  /* ------------------ FORM FIELDS WITH FIELDSET ASSIGNMENT ------------------ */
  const formFields = [
    /* ================= BASIC SOCIETY INFORMATION ================= */
    {
      name: "societyName",
      label: "Society Name",
      placeholder: "Enter society name",
      type: "text",
      required: true,
      fieldset: "basicInfo",
      colSpan: 6,
    },
    {
      name: "societyCode",
      label: "Society Code",
      placeholder: "Enter society code",
      type: "text",
      required: true,
      fieldset: "basicInfo",
      colSpan: 3,
    },
    {
      name: "registrationNumber",
      label: "Registration Number",
      placeholder: "Enter registration number",
      type: "text",
      required: true,
      fieldset: "basicInfo",
      colSpan: 3,
    },
    {
      name: "totalArea",
      label: "Total Area",
      placeholder: "Enter total area",
      type: "text",
      required: true,
      fieldset: "basicInfo",
      colSpan: 3,
    },
    {
      name: "establishmentYear",
      label: "Establishment Year",
      placeholder: "Select year",
      type: "select",
      required: true,
      options: Array.from(
        { length: new Date().getFullYear() - 1900 + 1 },
        (_, i) => {
          const year = new Date().getFullYear() - i;
          return { value: year.toString(), label: year.toString() };
        }
      ),
      fieldset: "basicInfo",
      colSpan: 3,
    },
    {
      name: "societyType",
      label: "Society Type",
      placeholder: "Select society type",
      type: "select",
      required: true,
      options: [
        { value: "apartment", label: "Apartment" },
        { value: "villa", label: "Villa" },
        { value: "mixed", label: "Mixed" },
      ],
      fieldset: "basicInfo",
      colSpan: 3,
    },
    {
      name: "societyLevelId",
      label: "Society Level",
      placeholder: "Select society level",
      type: "select",
      required: true,
      options: levelOptions,
      fieldset: "basicInfo",
      colSpan: 3,
    },

    /* ================= LOCATION DETAILS ================= */
    {
      name: "addressLine1",
      label: "Address Line 1",
      type: "textarea",
      required: true,
      fieldset: "location",
      colSpan: 12,
    },
    {
      name: "areaLocality",
      label: "Area / Locality",
      placeholder: "Enter area",
      type: "text",
      required: true,
      fieldset: "location",
      colSpan: 4,
    },
    {
      name: "stateCode",
      label: "State",
      placeholder: "Select state",
      type: "select",
      required: true,
      options: stateOptions,
      fieldset: "location",
      colSpan: 4,
      // ✅ onChange callback - will be called when state changes
      onChange: (value: string, form: any) => {
        console.log("State changed:", value);
        if (value) {
          // Clear district when state changes
          form.setFieldValue("districtCode", "");
          // Fetch districts for selected state
          getDistrictMaster(Number(value));
        } else {
          // Clear districts if state is cleared
          setDistrictData([]);
          form.setFieldValue("districtCode", "");
        }
      },
    },
    {
      name: "districtCode",
      label: "District",
      placeholder: "Select District",
      type: "text",
      required: true,
      options: districtOptions,
      fieldset: "location",
      colSpan: 4,
      // ✅ Optional: disable if no state selected
      // disabled: districtOptions.length === 0,
    },
    {
      name: "city",
      label: "City",
      placeholder: "Enter city",
      type: "text",
      required: true,
      fieldset: "location",
      colSpan: 4,
    },
    {
      name: "pincode",
      label: "Pincode",
      placeholder: "e.g. 600001",
      type: "number",
      required: true,
      fieldset: "location",
      colSpan: 4,
    },
    {
      name: "landmark",
      label: "Landmark",
      placeholder: "e.g. Near Metro Station",
      type: "text",
      required: false,
      fieldset: "location",
      colSpan: 4,
    },

    /* ================= BUILDING & UNIT INFORMATION ================= */
    {
      name: "blockName",
      label: "Block Name",
      placeholder: "e.g. A Block",
      type: "text",
      required: true,
      fieldset: "building",
      colSpan: 2,
    },
    {
      name: "numberOfBuildings",
      label: "Buildings",
      placeholder: "e.g. 2",
      type: "number",
      required: true,
      fieldset: "building",
      colSpan: 2,
    },
    {
      name: "numberOfFloors",
      label: "No. of Floors",
      placeholder: "e.g. 10",
      type: "number",
      required: true,
      fieldset: "building",
      colSpan: 2,
    },
    {
      name: "totalFlats",
      label: "Total Flats",
      placeholder: "e.g. 200",
      type: "number",
      required: true,
      fieldset: "building",
      colSpan: 2,
    },
    {
      name: "parkingSlots",
      label: "Parking Slots",
      placeholder: "e.g. 80",
      type: "number",
      required: true,
      fieldset: "building",
      colSpan: 2,
    },

    /* ================= SOCIETY ADMIN (PRIMARY CONTACT) ================= */
    {
      name: "adminName",
      label: "Admin Name",
      placeholder: "Enter admin name",
      type: "text",
      required: true,
      fieldset: "adminInfo",
      colSpan: 4,
    },
    {
      name: "adminMobile",
      label: "Mobile Number",
      placeholder: "e.g. 9876543210",
      type: "text",
      required: true,
      fieldset: "adminInfo",
      colSpan: 4,
    },
    {
      name: "adminEmail",
      label: "Email",
      placeholder: "e.g. admin@example.com",
      type: "email",
      required: true,
      fieldset: "adminInfo",
      colSpan: 4,
    },

    /* ================= STATUS & CONTROL ================= */
    {
      name: "packageId",
      label: "Package Name",
      placeholder: "Select package",
      type: "select",
      required: true,
      options: packageOptions,
      fieldset: "status",
      colSpan: 6,
    },
    {
      name: "status",
      label: "Society Status",
      placeholder: "Select society status",
      type: "select",
      required: true,
      options: STATUS_OPTIONS,
      fieldset: "status",
      colSpan: 6,
    },
  ];

  return (
    <Stack gap="md">
      {/* Breadcrumbs */}
      <AppBreadcrumbs
        items={[
          { label: "Society Management", path: RouteConfig.SOCIETY_MGT },
          { label: "New society" },
        ]}
      />

      {/* Header */}
      <Group justify="space-between">
        <Affix position={{ bottom: 40, right: 20 }}>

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
            onClick={() => {
              setEditMode(false);
              setSelectedSociety(null);
              setDrawerOpened(true);
            }}
          >
            Create society
          </Button>
        </Affix>
      </Group>

      {/* Filters */}
      <Group gap="sm">
        <TextInput
          placeholder="Search by name or code"
          leftSection={<IconSearch size={16} />}
        />

        <Select
          placeholder="Status"
          data={STATUS_OPTIONS}
          clearable
        />

        <Select
          placeholder="Society Level"
          data={levelOptions}
          clearable
        />
      </Group>

      {/* Data Table */}
      <Box>
        <DataTable
          data={societyData}
          columns={columns as any}
          pageSize={RECORDS_PER_PAGE}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          totalRecords={0}
        />
      </Box>

      {/* Drawer Form with Fieldsets */}
      <DrawerForm
        key={selectedSociety?.societyId || "new"}   // 🔥 VERY IMPORTANT
        position="right"
        opened={drawerOpened}
        onClose={() => setDrawerOpened(false)}
        title={editMode ? "Edit Society" : "Add Society"}
        fields={formFields as any}
        fieldsets={fieldsetConfigs}
        initialValues={
          editMode && selectedSociety
            ? mapSocietyToForm(selectedSociety)
            : {
              blocks: [
                {
                  blockName: "",
                  numberOfBuildings: "",
                  numberOfFloors: "",
                  totalFlats: "",
                  parkingSlots: "",
                },
              ],
            }
        }
        onSubmit={async (values) => {

          const payload = transformToPayload(values);

          console.log("Form Values:", values);
          console.log("API Payload:", payload);

          await createSociety(payload);
          setDrawerOpened(false);
          fetchSocietyDetails(); // refresh table
        }}


        size="xl"
      />

    </Stack>
  );
};

export default NewSociety;

