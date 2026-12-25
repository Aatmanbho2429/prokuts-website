/**
 * Every piece of footage on the site. These are stand-ins: put your own files in
 * /public and point `src` at them, for example "/hero-1.mp4".
 * `from` and `to` choose which seconds play. `poster` is a still, shown until the clip loads.
 */
export type Clip = { src: string; small?: string; poster?: string; from: number; to: number };

const shelf = "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P";

const train: Clip = {
  src: `${shelf}/e02bb27f-80d8-445f-a03e-1b609dac4261.mp4`,
  small: `${shelf}/e8eb434f-d097-4b1b-b9e6-c8b46fa43040.mp4`,
  poster: `${shelf}/5e018553-cb8a-420a-819f-fcdfa08e5df0.jpg`,
  from: 0,
  to: 2.2,
};
const stairwell: Clip = { src: `${shelf}/6b0bd33e-2a03-471d-b61d-3d49f25ca16f.mp4`, from: 0, to: 3 };
const hills: Clip = {
  src: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261014_144105_b4b14bc7-788f-4997-86aa-ce920dc8fe96.mp4",
  from: 0,
  to: 3,
};

export const heroClips = [train, hills, stairwell];
export const gradeClip = hills;
export const reelClip = train;
