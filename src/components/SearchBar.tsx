import { useState } from "react";
import { Search } from "lucide-react";
import { motion } from "framer-motion";

interface SearchBarProps {
  onSearch: (username: string) => void;
  isLoading: boolean;
}

const SearchBar = ({ onSearch, isLoading }: SearchBarProps) => {
  const [username, setUsername] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) onSearch(username.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto">
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-lg opacity-40 group-hover:opacity-70 blur transition-opacity duration-300" />
        <div className="relative flex items-center bg-card rounded-lg border border-border">
          <span className="pl-4 text-muted-foreground">@</span>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter Twitter/X username..."
            className="flex-1 bg-transparent px-2 py-4 text-foreground placeholder:text-muted-foreground outline-none font-body text-lg"
            aria-label="Twitter username"
          />
          <motion.button
            type="submit"
            disabled={isLoading || !username.trim()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="m-1.5 px-6 py-2.5 bg-primary text-primary-foreground rounded-md font-display font-semibold disabled:opacity-50 flex items-center gap-2 transition-colors"
          >
            <Search className="w-4 h-4" />
            {isLoading ? "Loading..." : "View Profile"}
          </motion.button>
        </div>
      </div>
    </form>
  );
};

export default SearchBar;
