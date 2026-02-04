import { ButtonIcon } from "@/components/ButtonIcon";
import { Header } from "@/components/Header";
import { Title } from "@/components/Title";
import { DrawerRoutesProps } from "@/routes/DrawerRoutes";
import { View } from "react-native";

type Props = DrawerRoutesProps<"product">;

export function Product(props: Props) {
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
          name="arrow-circle-left"
          onPress={() => props.navigation.goBack()}
        />
        <Title>Product</Title>
      </Header>
    </View>
  );
}
