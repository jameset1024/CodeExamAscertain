import {type RouteConfig, index, route} from "@react-router/dev/routes";

export default [
    index("routes/index.tsx"),
    route("patients", "routes/patients.tsx"),
    route("patient/:id", "routes/view_patient.tsx"),
    route("*", "routes/not_found.tsx")
] satisfies RouteConfig;
