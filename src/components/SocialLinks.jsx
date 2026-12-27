import { FolderOpen, Film, Palette } from "lucide-react";
import { DANI_PROFILE } from "../data/daniPortfolio";

const portfolioLinks = [
  {
    name: "Google Drive",
    displayName: "Full Portfolio Archive",
    subText: "All design works & videos",
    icon: FolderOpen,
    url: DANI_PROFILE.driveFolderUrl,
  },
  {
    name: "Design Works",
    displayName: "DESIGN Folder",
    subText: "Cocombee, Rafflesia.sg, SMC, YSAJ, USWATI, SIP",
    icon: Palette,
    url: "https://drive.google.com/drive/folders/1AjST6Zh-AAIYIq7oXkQZ6FcHtT9cQ_WE",
  },
  {
    name: "Video Dokumenter",
    displayName: "Video Dokumenter",
    subText: "Trailer, YouTube cover & Reels poster",
    icon: Film,
    url: "https://drive.google.com/drive/folders/1avYHG1_qs8w7oEb4MfrgmmT8ngmXN7Te",
  },
];

const SocialLinks = () => {
  return (
    <div className="w-full bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-6 py-8 backdrop-blur-xl">
      <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
        <span className="inline-block w-8 h-1 bg-indigo-500 rounded-full"></span>
        Portfolio Links
      </h3>

      <div className="flex flex-col gap-3">
        {portfolioLinks.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-400/40 hover:bg-white/10 transition-all duration-300"
            >
              <div className="p-2.5 rounded-lg bg-indigo-500/20 text-indigo-300">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold text-gray-100 group-hover:text-white">
                  {item.displayName}
                </span>
                <span className="text-xs text-gray-400 truncate">
                  {item.subText}
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default SocialLinks;
