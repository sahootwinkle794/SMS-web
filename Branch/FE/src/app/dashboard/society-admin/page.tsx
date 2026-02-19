import { useGreeting } from "@/hooks/useGreeting";
import { Center, Title } from "@mantine/core";

const SocietyAdminDashboard  = () => {
  const greeting = useGreeting();
  return (
    <>
      <Center>
        <Title order={5}>{greeting}</Title>
      </Center>
      <Center>
        <Title order={6}>Welcome to Society Admin Dashboard Screen</Title>
      </Center>
    </>
  );
};

export default SocietyAdminDashboard ;