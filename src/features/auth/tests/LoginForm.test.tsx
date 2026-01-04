import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import LoginForm from "../components/LoginForm";

/* =========================
   Mocks
========================= */

// 🧠 mock navigate
const mockNavigate = vi.fn();

// 🧠 dynamic error state from useLogin
let mockError: unknown = null;

// 🧠 mock handleLogin
const mockHandleLogin = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<any>("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// 🧠 mock useLogin hook
vi.mock("../hooks/useLogin", () => ({
  useLogin: () => ({
    handleLogin: mockHandleLogin,
    isLoading: false,
    error: mockError,
  }),
}));

/* =========================
   Test Utils
========================= */

const renderWithRouter = (ui: React.ReactElement) => {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
};

/* =========================
   Tests
========================= */

describe("LoginForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockError = null;
  });

  test("renders login inputs and button", () => {
    renderWithRouter(<LoginForm />);

    expect(
      screen.getByLabelText(/email address/i)
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText(/enter your password/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /sign in/i })
    ).toBeInTheDocument();
  });

  test("shows validation errors when submitting empty form", async () => {
    const user = userEvent.setup();
    renderWithRouter(<LoginForm />);

    await user.click(
      screen.getByRole("button", { name: /sign in/i })
    );

    expect(
      await screen.findByText(/email is required/i)
    ).toBeInTheDocument();

    expect(
      await screen.findByText(/password is required/i)
    ).toBeInTheDocument();
  });

  test("calls login and redirects on success", async () => {
    const user = userEvent.setup();
    mockHandleLogin.mockResolvedValueOnce({});

    renderWithRouter(<LoginForm />);

    await user.type(
      screen.getByLabelText(/email address/i),
      "test@test.com"
    );

    await user.type(
      screen.getByPlaceholderText(/enter your password/i),
      "12345678"
    );

    await user.click(
      screen.getByRole("button", { name: /sign in/i })
    );

    await waitFor(() => {
      expect(mockHandleLogin).toHaveBeenCalledWith({
        email: "test@test.com",
        password: "12345678",
        rememberMe: false,
      });
    });

    expect(mockNavigate).toHaveBeenCalledWith("/dashboard");
  });

  test("shows error message on login failure", async () => {
    const user = userEvent.setup();

    // simulate API failure via error state
    mockHandleLogin.mockResolvedValueOnce({});
    mockError = { message: "Invalid email or password" };

    renderWithRouter(<LoginForm />);

    await user.type(
      screen.getByLabelText(/email address/i),
      "wrong@test.com"
    );

    await user.type(
      screen.getByPlaceholderText(/enter your password/i),
      "wrongpassword"
    );

    await user.click(
      screen.getByRole("button", { name: /sign in/i })
    );

    expect(
      await screen.findByText(/invalid email or password/i)
    ).toBeInTheDocument();
  });
});
