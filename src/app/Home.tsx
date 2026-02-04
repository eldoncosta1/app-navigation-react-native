import { ButtonIcon } from "@/components/ButtonIcon";
import { Header } from "@/components/Header";
import { Title } from "@/components/Title";
import { DrawerRoutesProps } from "@/routes/DrawerRoutes";
import { View } from "react-native";

type Props = DrawerRoutesProps<"home">;

export function Home(props: Props) {
  return (
    <View
      style={{
        flex: 1,
        padding: 32,
        paddingTop: 54,
        backgroundColor: "#fff",
      }}
    >
      <Header>
        <ButtonIcon
          name="menu"
          onPress={() => props.navigation.toggleDrawer()}
        />

        <Title>Home</Title>

        <ButtonIcon
          name="add-circle"
          onPress={() => props.navigation.navigate("product", { id: "7" })}
        />
      </Header>
    </View>
  );
}
