import { createBrowserRouter, Navigate } from "react-router";

import ErrorPage from "../components/ErrorPage.jsx";
import RootLayout from "../components/layout/RootLayout.jsx";
import AssociatesPrivacyPolicyPage from "../routes/asociados/AssociatesPrivacyPolicyPage.jsx";
import BootcampPage from "../routes/bootcamp/BootcampPage.jsx";
import BootcampPrivacyPolicyPage from "../routes/bootcamp/BootcampPrivacyPolicyPage.jsx";
import HomePage from "../routes/home/HomePage.jsx";
import RegistrationPrivacyPolicyPage from "../routes/inscripcion/RegistrationPrivacyPolicyPage.jsx";
import JoinPage from "../routes/join/JoinPage.jsx";
import WhatsAppJoinPage from "../routes/whatsapp/WhatsAppJoinPage.jsx";
import TeamPage from "../routes/team/TeamPage.jsx";
import SponsorsPage from "../routes/sponsors/SponsorsPage.jsx";
import ActivitiesPrivacyPolicyPage from "../routes/privacidad/ActivitiesPrivacyPolicyPage.jsx";
import SpaceForumPage from "../routes/space-forum/SpaceForumPage.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        errorElement: <ErrorPage />,
        
        children: [
            { index: true, element: <HomePage /> },
            { path: "projects", element: <Navigate to="/#projects" replace /> },
            {
                path: "projects/sigma",
                element: <Navigate to="/?project=sigma#projects" replace />,
            },
            {
                path: "projects/ascend-a4",
                element: <Navigate to="/?project=ascend-a4#projects" replace />,
            },
            {
                path: "projects/rocket-a4",
                element: <Navigate to="/?project=ascend-a4#projects" replace />,
            },
            {
                path: "projects/jet-engine",
                element: <Navigate to="/?project=jet-engine#projects" replace />,
            },
            { path: "team", element: <TeamPage /> },
            { path: "join", element: <JoinPage /> },
            { path: "space-forum", element: <SpaceForumPage /> },
            { path: "unirse-whatsapp", element: <WhatsAppJoinPage /> },
            { path: "sponsors", element: <SponsorsPage /> },
            { path: "bootcamp", element: <BootcampPage /> },
            { path: "bootcamp/politica-de-privacidad", element: <BootcampPrivacyPolicyPage /> },
            { path: "privacidad", element: <ActivitiesPrivacyPolicyPage /> },
            { path: "politica-de-privacidad-asociados", element: <AssociatesPrivacyPolicyPage /> },
            { path: "inscripcion/politica-de-privacidad", element: <RegistrationPrivacyPolicyPage /> },
        ]
    },
    {
        path: "/404",
        element: <ErrorPage />,
    },
    {
        path: "*",
        element: <ErrorPage />,
    }
]);

export default router;
