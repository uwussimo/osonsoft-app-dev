export interface Social {
  github: string;
  twitter: string;
  linkedin: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
  social?: Social;
}
