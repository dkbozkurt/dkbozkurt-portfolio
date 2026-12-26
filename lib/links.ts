// Kept apart from data.tsx because the header is a Client Component: importing
// the links from there would pull every section's copy and images into the
// browser bundle with them.
export const links = [
    { name: "Home", hash: "#home" },
    { name: "About", hash: "#about" },
    { name: "Experience", hash: "#experience" },
    { name: "Education", hash: "#education" },
    { name: "Skills", hash: "#skills" },
    { name: "Languages", hash: "#languages" },
    { name: "PlayableAds", hash: "#playableAds" },
    { name: "Projects", hash: "#projects" },
    { name: "Activities", hash: "#activities" },
    { name: "Certificates", hash: "#certificates" },
    { name: "Contact", hash: "#contact" },
] as const;
