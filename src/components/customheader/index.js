import React, { useCallback, useMemo, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { width } from "react-native-dimension";
import { Menu } from "react-native-paper";
import { colors } from "../../constants";

const AppHeader = ({
  isMenu,
  leftIcon,
  rightIcon,
  secondRightIcon,
  thirdRightIcon,
  menuContent,
  tabHeading,     
  tabheadingColor,  // ✅ New prop for top heading
  headingText,
  onLeftIconPress,
  onRightIconPress,
  headingColor,
  onSecondRightIconPress,
  onThirdRightIconPress,
  chatHeaderData,
  isShowMenuIcon,
}) => {
  const [openMenu, setOpenMenu] = useState(false);

  const handleMenuPress = useCallback((item) => {
    setOpenMenu(false);
    if (item?.onPress) item.onPress();
  }, []);

  const renderMenuItems = useCallback(
    () => (
      <>
        {menuContent?.map((item, index) => (
          <Menu.Item
            key={index}
            titleStyle={{ color: colors.black, fontSize: 12 }}
            leadingIcon={() =>
              isShowMenuIcon ? (
                <View
                  style={{
                    height: width(8),
                    width: width(8),
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Image
                    source={item?.icon}
                    style={{ width: 17, height: 17, resizeMode: "contain" }}
                  />
                </View>
              ) : null
            }
            style={{ height: 35, marginBottom: 6, justifyContent: "center" }}
            onPress={() => handleMenuPress(item)}
            title={item?.title}
          />
        ))}
      </>
    ),
    [handleMenuPress]
  );

  return (
    <View>
      <View
        style={{
          backgroundColor: colors.backgroundLight,
          height: 90, // increased height to fit tabHeading
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: width(3),
        }}
      >
        {/* LEFT ICON */}
        {leftIcon && (
          <TouchableOpacity
            onPress={onLeftIconPress}
            style={{ position: "absolute", left: width(3) }}
          >
            <Image
              resizeMode="contain"
              style={{ width: 18, height: 18 }}
              source={leftIcon}
            />
          </TouchableOpacity>
        )}

        {/* CENTER TEXT */}
        <View style={{ position: "absolute", left: 10 }}>
          {tabHeading && (
            <Text
              style={{
                fontSize: 18,
                fontWeight: "500",
                color: colors.textLight,
                color: tabheadingColor || colors.black,
              }}
            >
              {tabHeading}
            </Text>
          )}
        </View>

        <View style={{ position: "absolute", left: 40 }}>

          {!chatHeaderData && headingText && (
            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
                color: headingColor || colors.black,
                marginTop: tabHeading ? 2 : 0,
              }}
            >
              {headingText}
            </Text>
          )}
        </View>

        {/* CHAT HEADER (name + last seen + profile) */}
        {chatHeaderData && (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              position: "absolute",
              left: width(9),
            }}
          >
            <Image
              resizeMode="cover"
              style={{
                width: 45,
                height: 45,
                borderRadius: 100,
                marginRight: 10,
              }}
              source={chatHeaderData.Icon}
            />
            <View>
              <Text style={{ fontSize: 14, fontWeight: "600" }}>
                {chatHeaderData.name}
              </Text>
              <Text style={{ fontSize: 10, color: colors.textLight }}>
                {chatHeaderData.lastSeen}
              </Text>
            </View>
          </View>
        )}

        {/* RIGHT ICONS */}
        <View
          style={{
            flexDirection: "row",
            position: "absolute",
            right: width(3),
          }}
        >
          {thirdRightIcon && (
            <TouchableOpacity
              onPress={onThirdRightIconPress}
              style={{ marginRight: 25 }}
            >
              <Image
                resizeMode="contain"
                style={{ width: 22, height: 22 }}
                source={thirdRightIcon}
              />
            </TouchableOpacity>
          )}

          {rightIcon && (
            <TouchableOpacity onPress={onRightIconPress} style={{ marginRight: 25 }}>
              <Image
                resizeMode="contain"
                style={{ width: 20, height: 20 }}
                source={rightIcon}
              />
            </TouchableOpacity>
          )}

          {isMenu && secondRightIcon && (
            <Menu
              visible={openMenu}
              onDismiss={() => setOpenMenu(false)}
              anchorPosition="bottom"
              contentStyle={styles.menu}
              elevation={5}
              statusBarHeight={-width(22)}
              anchor={useMemo(
                () => (
                  <TouchableOpacity onPress={() => setOpenMenu(true)}>
                    <Image
                      resizeMode="contain"
                      style={{ width: 24, height: 24 }}
                      source={secondRightIcon}
                    />
                  </TouchableOpacity>
                ),
                [openMenu]
              )}
            >
              {renderMenuItems()}
            </Menu>
          )}

          {!isMenu && secondRightIcon && (
            <TouchableOpacity onPress={onSecondRightIconPress}>
              <Image
                resizeMode="contain"
                style={{ width: 24, height: 24 }}
                source={secondRightIcon}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  menu: {
    backgroundColor: colors.white,
    borderRadius: 10,
    borderColor: colors.border,
    top: width(25),
    borderWidth: 1,
  },
});
