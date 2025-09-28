    import * as React from "react";
    import Tabs from "@mui/material/Tabs";
    import Tab from "@mui/material/Tab";
    import Box from "@mui/material/Box";
    import Grid from "@mui/material/Grid";
    import NutCard from "./Card";
    import { proteins, fats, carbs } from "./data";

    function CustomTabPanel({ children, value, index }) {
    return (
        <div hidden={value !== index}>
        {value === index && (
            <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
                {children}
            </Grid>
            </Box>
        )}
        </div>
    );
    }

    export default function BasicTabs() {
    const [value, setValue] = React.useState(0);
    const handleChange = (event, newValue) => setValue(newValue);

    return (
        <Box sx={{ width: "100%", fontFamily: "'Cairo', sans-serif" }}>
        <Tabs
            value={value}
            onChange={handleChange}
            aria-label="food tabs"
            centered
            sx={{
            "& .MuiTab-root": {
                fontFamily: "'Cairo', sans-serif",
                fontWeight: "bold",
                fontSize: "1.1rem",
            },
            "& .Mui-selected": {
                color: "#FF6F61 !important",
            },
            "& .MuiTabs-indicator": {
                backgroundColor: "#FF6F61",
            },
            }}
        >
            <Tab label="بروتين" />
            <Tab label="دهون" />
            <Tab label="كربوهيدرات" />
        </Tabs>

        <CustomTabPanel value={value} index={0}>
            {proteins.map((nut) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={nut.name}>
                <NutCard {...nut} />
            </Grid>
            ))}
        </CustomTabPanel>

        <CustomTabPanel value={value} index={1}>
            {fats.map((nut) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={nut.name}>
                <NutCard {...nut} />
            </Grid>
            ))}
        </CustomTabPanel>

        <CustomTabPanel value={value} index={2}>
            {carbs.map((nut) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={nut.name}>
                <NutCard {...nut} />
            </Grid>
            ))}
        </CustomTabPanel>
        </Box>
    );
    }
