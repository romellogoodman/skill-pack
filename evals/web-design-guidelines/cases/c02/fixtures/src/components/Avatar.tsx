type AvatarProps = {
  src: string;
  name: string;
  size?: number;
};

export function Avatar({ src, name, size = 40 }: AvatarProps) {
  return (
    <div className="flex items-center gap-2">
      <img src={src} className="rounded-full object-cover" />
      <span className="text-sm font-medium">{name}</span>
    </div>
  );
}
