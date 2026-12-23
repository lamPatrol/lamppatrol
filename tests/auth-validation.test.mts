import test from "node:test";
import assert from "node:assert/strict";
import {
  isValidEmail,
  validateLoginForm,
  validateRegisterForm,
} from "../src/lib/auth/auth-types.ts";

test("isValidEmail validates complete institutional emails", () => {
  assert.equal(isValidEmail("ana.torres@lightpath.example"), true);
  assert.equal(isValidEmail("ana.torres@"), false);
  assert.equal(isValidEmail("sin-arroba"), false);
  assert.equal(isValidEmail(""), false);
});

test("validateLoginForm returns field-specific errors for invalid input", () => {
  const invalid = validateLoginForm("ana.torres@", "");
  assert.equal(invalid.email, "Ingresa una dirección de correo completa.");
  assert.equal(invalid.password, "Ingresa tu contraseña para continuar.");

  const valid = validateLoginForm("ana.torres@lightpath.example", "acceso-demo");
  assert.deepEqual(valid, {});
});

test("validateRegisterForm enforces required fields, password match, and policies", () => {
  const invalid = validateRegisterForm({
    fullName: "An",
    email: "correo-invalido",
    documentNumber: "12",
    phone: "abc",
    roleCode: "RUTERO",
    password: "123",
    confirmPassword: "456",
    acceptPolicies: false,
  });

  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.documentNumber);
  assert.ok(invalid.phone);
  assert.ok(invalid.password);
  assert.ok(invalid.confirmPassword);
  assert.ok(invalid.acceptPolicies);

  const valid = validateRegisterForm({
    fullName: "Ana Torres",
    email: "ana.torres@lightpath.example",
    documentNumber: "1045678901",
    phone: "300 123 4567",
    roleCode: "ADMIN",
    password: "Password123",
    confirmPassword: "Password123",
    acceptPolicies: true,
  });

  assert.deepEqual(valid, {});
});
