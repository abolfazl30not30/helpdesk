import type { ThemeConfig } from "antd";

const theme: ThemeConfig = {
    token: {
        colorPrimary: "#0b2d87",
        colorPrimaryHover: "#E7EEFF",
        colorPrimaryActive: "#0a2670",
        colorBgBase: "#f8fafc",
        colorBgContainer: "rgba(255, 255, 255, 0.7)",
        colorBgElevated: "#FFFFFF",
        colorTextBase: "#1e293b",
        colorText: "#1e293b",
        colorTextSecondary: "#64748b",
        colorBorder: "rgba(100, 116, 139, 0.2)",
        colorBorderSecondary: "rgba(100, 116, 139, 0.1)",
        colorSplit: "rgba(100, 116, 139, 0.1)",
        fontFamily: "var(--font-iransans), Arial, sans-serif",
        fontSize: 12,
        borderRadius: 16,
        colorBgTextHover: "#E7EEFF",
        colorBgTextActive: "#E7EEFF",
    },
    components: {
        Button: {
            colorPrimary: "#0b2d87",
            colorPrimaryHover: "#0a2670",
            colorPrimaryActive: "#091f5a",
            primaryColor: "#FFFFFF",
            defaultBorderColor: "#0b2d87",
            defaultColor: "#0b2d87",
        },
        Modal: {
            borderRadiusLG: 24,
            contentBg: "#FFFFFF",
            headerBg: "#FFFFFF",
        },
        Dropdown: {
            borderRadiusLG: 12,
            controlItemBgHover: "#E7EEFF",
            controlItemBgActive: "#E7EEFF",
        },
        Input: {
            colorBorder: "rgba(100, 116, 139, 0.2)",
            colorPrimaryHover: "#0b2d87",
            activeBorderColor: "#0b2d87",
            hoverBorderColor: "#0b2d87",
        },
        Select: {
            colorBorder: "rgba(100, 116, 139, 0.2)",
            controlItemBgHover: "#E7EEFF",
            optionSelectedBg: "#E7EEFF",
        },
        Menu: {
            itemBg: "transparent",
            itemHoverBg: "#E7EEFF",
            itemSelectedBg: "#E7EEFF",
            itemSelectedColor: "#0b2d87",
        },
    },
};

export default theme;
