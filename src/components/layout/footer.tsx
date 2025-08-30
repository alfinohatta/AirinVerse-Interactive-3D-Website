export default function Footer() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="container mx-auto py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} AirinVerse. All Rights Reserved.</p>
        <p className="mt-1">A showcase for Airin Graha Solusindo</p>
      </div>
    </footer>
  );
}
