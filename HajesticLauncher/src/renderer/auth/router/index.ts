import { createRouter, createWebHashHistory } from "vue-router";
import { useResetFlowStore } from "../../stores/resetFlow";
import { useAuthStore, useRegisterFlowStore } from "../../validation/schemaFromRules";
import RegisterLayout from "../components/RegisterLayout.vue";
import ResetLayout from "../components/ResetLayout.vue";
import Confirm2FAPage from "../pages/Confirm2FAPage.vue";
import LoginPage from "../pages/LoginPage.vue";
import RegisterConfirmPage from "../pages/register/ConfirmPage.vue";
import RegisterCredentialsPage from "../pages/register/CredentialsPage.vue";
import RegisterDetailsPage from "../pages/register/DetailsPage.vue";
import ResetConfirmPage from "../pages/reset/ConfirmPage.vue";
import ResetEmailPage from "../pages/reset/EmailPage.vue";

export function requires2FAChallenge() {
  const store = useAuthStore();
  if (store.snapshot.state === "requires-2fa") return true;
  return { name: "login" };
}

export function requiresDetails() {
  const flow = useRegisterFlowStore();
  if (flow.detailsComplete) return true;
  return { name: "register-details" };
}

export function requiresPendingEmail() {
  const store = useAuthStore();
  if (store.snapshot.state === "requires-email-confirm") return true;
  return { name: "register-details" };
}

export function requiresResetEmail() {
  const flow = useResetFlowStore();
  if (flow.emailSent) return true;
  return { name: "reset-email" };
}

export const routes = [
  {
    path: "/",
    redirect: { name: "login" }
  },
  { path: "/login", name: "login", component: LoginPage },
  {
    path: "/login/2fa",
    name: "login-2fa",
    component: Confirm2FAPage,
    beforeEnter: requires2FAChallenge
  },
  {
    path: "/register",
    name: "register",
    component: RegisterLayout,
    redirect: { name: "register-details" },
    children: [
      { path: "details", name: "register-details", component: RegisterDetailsPage },
      {
        path: "credentials",
        name: "register-credentials",
        component: RegisterCredentialsPage,
        beforeEnter: requiresDetails
      },
      {
        path: "confirm",
        name: "register-confirm",
        component: RegisterConfirmPage,
        beforeEnter: requiresPendingEmail
      }
    ]
  },
  {
    path: "/reset",
    name: "reset",
    component: ResetLayout,
    redirect: { name: "reset-email" },
    children: [
      { path: "email", name: "reset-email", component: ResetEmailPage },
      {
        // Код из письма + новый пароль на одном экране: бэк валидирует код
        // только вместе с паролем, отдельного verify-шага нет — иначе шаг кода
        // можно было «проскипать» любыми цифрами.
        path: "confirm",
        name: "reset-confirm",
        component: ResetConfirmPage,
        beforeEnter: requiresResetEmail
      }
    ]
  }
];

export const router = createRouter({
  history: createWebHashHistory(),
  routes
});
