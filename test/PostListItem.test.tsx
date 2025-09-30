import { render, screen } from "@testing-library/react";
import PostListItem from "@/components/PostListItem";

describe("PostListItem", () => {
  it("renders title and truncated body", () => {
    const post = { id: 1, userId: 1, title: "Hello", body: "a".repeat(150) };
    render(<PostListItem post={post} />);
    expect(screen.getByText("Hello")).toBeInTheDocument();
    expect(screen.getByText(/…$/)).toBeInTheDocument();
  });
});
