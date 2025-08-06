import React from "react";
import { Helmet } from "react-helmet";
import { toast } from "sonner";
import Header from "../../components/ui/Header";
import Sidebar from "../../components/ui/Sidebar";

const SettingsPage = () => {
//   React.useEffect(() => {
//     toast.info("Welcome to your settings page! Update your preferences below.");
//   }, []);

  return (
    <>
      <Helmet>
        <title>Settings - ClientStack | User Preferences</title>
        <meta name="description" content="Manage your ClientStack account settings, profile, and preferences." />
      </Helmet>
      <div className="min-h-screen flex bg-background">
        <Sidebar />
        <div className="flex-1 flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 p-8 max-w-3xl mx-auto w-full">
            <h1 className="text-3xl font-bold mb-6">User Settings</h1>
            <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-semibold mb-4">Profile Information</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Full Name</label>
                  <input type="text" className="w-full border border-border rounded px-3 py-2" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email Address</label>
                  <input type="email" className="w-full border border-border rounded px-3 py-2" placeholder="you@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Password</label>
                  <input type="password" className="w-full border border-border rounded px-3 py-2" placeholder="••••••••" />
                </div>
                <button
                  type="button"
                  className="bg-primary text-primary-foreground px-4 py-2 rounded hover:bg-primary/90 transition-colors"
                  onClick={() => toast.success("Profile updated successfully!")}
                >
                  Save Changes
                </button>
              </form>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 shadow-sm mt-8">
              <h2 className="text-xl font-semibold mb-4">Preferences</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Theme</label>
                  <select className="w-full border border-border rounded px-3 py-2">
                    <option>System Default</option>
                    <option>Light</option>
                    <option>Dark</option>
                  </select>
                </div>
                <button
                  type="button"
                  className="bg-primary text-primary-foreground px-4 py-2 rounded hover:bg-primary/90 transition-colors"
                  onClick={() => toast.info("Preferences saved!")}
                >
                  Save Preferences
                </button>
              </form>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default SettingsPage;