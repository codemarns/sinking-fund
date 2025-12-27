export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div id="template" className="p-6">
      {children}
    </div>
  );
}
