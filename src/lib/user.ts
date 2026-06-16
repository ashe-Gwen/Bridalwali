// Placeholder "current user" for the account UI shell.
//
// Bridalwali has no customer authentication yet — bookings are anonymous. This
// module is the single source of truth for the signed-in user so the avatar,
// header dropdown and /account page can be built now. When real auth lands,
// replace getCurrentUser() with a session lookup and the rest stays the same.

export type CurrentUser = {
  name: string;
  email: string;
  phone?: string;
  city?: string;
  avatarUrl?: string | null;
};

const MOCK_USER: CurrentUser = {
  name: "Aarohi Sharma",
  email: "aarohi.sharma@example.com",
  phone: "+91 98400 12345",
  city: "Chennai",
  avatarUrl: null,
};

export function getCurrentUser(): CurrentUser {
  return MOCK_USER;
}

// Two-letter initials from the first and last word of a name, e.g.
// "Aarohi Sharma" -> "AS", "Priya" -> "PR".
export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}
