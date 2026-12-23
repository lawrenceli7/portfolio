import emailjs from "@emailjs/browser";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import Contact from "../pages/Contact";

// No test may send a real email.
vi.mock("@emailjs/browser", () => ({ default: { send: vi.fn() } }));
const send = vi.mocked(emailjs.send);

const fillAndSubmit = async () => {
  await userEvent.type(screen.getByLabelText("Full Name:"), "Ada");
  await userEvent.type(screen.getByLabelText("Email:"), "ada@example.com");
  await userEvent.type(screen.getByLabelText("Subject:"), "Hello");
  await userEvent.type(screen.getByLabelText("Message:"), "Nice site.");
  await userEvent.click(screen.getByRole("button", { name: /send message/i }));
};

describe("contact form", () => {
  afterEach(() => {
    send.mockReset();
    vi.restoreAllMocks();
  });

  it("sends the entered values and confirms", async () => {
    send.mockResolvedValue({ status: 200, text: "OK" });
    render(<Contact />);
    await fillAndSubmit();

    expect(
      await screen.findByText("Message sent successfully."),
    ).toBeInTheDocument();
    expect(send).toHaveBeenCalledWith(
      expect.any(String),
      expect.any(String),
      {
        user_name: "Ada",
        user_email: "ada@example.com",
        user_subject: "Hello",
        user_message: "Nice site.",
      },
      expect.anything(),
    );
    expect(screen.getByLabelText("Full Name:")).toHaveValue("");
  });

  it("reports a failure and keeps what was typed", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    send.mockRejectedValue(new Error("offline"));
    render(<Contact />);
    await fillAndSubmit();

    expect(await screen.findByText(/message failed/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Full Name:")).toHaveValue("Ada");
  });

  it("sends nothing when the hidden bot field is filled", async () => {
    const { container } = render(<Contact />);
    container.querySelector<HTMLInputElement>('[name="website"]')!.value = "x";
    await fillAndSubmit();

    expect(send).not.toHaveBeenCalled();
  });
});
