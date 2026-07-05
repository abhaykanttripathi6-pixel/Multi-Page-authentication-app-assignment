import { render, screen, act } from "@testing-library/react";
import Profile from "../pages/Profile";
import { AuthContext } from "../context/AuthProvider";
import { MemoryRouter, Routes, Route } from "react-router-dom";

test("loading profile asynchronously", async () => {
  jest.useFakeTimers();

  const mockContext = {
    state: [
      {
        id: 1,
        username: "Abhay",
        emailAddress: "abhay@gmail.com",
      },
    ],
  };

  render(
    <AuthContext.Provider value={mockContext}>
      <MemoryRouter initialEntries={["/profile/1"]}>
        <Routes>
          <Route path="/profile/:userId" element={<Profile />} />
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  );

  expect(screen.getByText('Loading...')).toBeInTheDocument();

  await act(async () => {
    jest.advanceTimersByTime(1000);
  });


  const elementUsername = await screen.findAllByText("Abhay");
  const elementUserEmail = await screen.findAllByText("abhay@gmail.com");

  for (let i = 0; i < elementUsername.length; i++) {
    expect(elementUsername[i]).toBeInTheDocument();
  }

  for (let i = 0; i < elementUserEmail.length; i++) {
    expect(elementUserEmail[i]).toBeInTheDocument();
  }

  jest.useRealTimers();

});
