import Navbar from '../navbar';

export default function NavbarExample() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-muted-foreground mb-4">Unauthenticated</p>
        <Navbar isAuthenticated={false} />
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-4">Authenticated</p>
        <Navbar 
          isAuthenticated={true} 
          onLogout={() => console.log('Logout clicked')} 
        />
      </div>
    </div>
  );
}
