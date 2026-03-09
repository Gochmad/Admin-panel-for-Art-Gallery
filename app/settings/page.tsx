export default function SettingsPage() {
  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-semibold leading-6 text-zinc-900">Settings</h1>
          <p className="mt-2 text-sm text-zinc-700">
            Manage your admin panel preferences.
          </p>
        </div>
      </div>
      <div className="mt-8">
        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold leading-7 text-zinc-900">Profile</h3>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-zinc-500">
            This information will be displayed publicly so be careful what you share.
          </p>
          <div className="mt-6 border-t border-zinc-100">
            <dl className="divide-y divide-zinc-100">
              <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                <dt className="text-sm font-medium leading-6 text-zinc-900">Full name</dt>
                <dd className="mt-1 text-sm leading-6 text-zinc-700 sm:col-span-2 sm:mt-0">Admin User</dd>
              </div>
              <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                <dt className="text-sm font-medium leading-6 text-zinc-900">Email address</dt>
                <dd className="mt-1 text-sm leading-6 text-zinc-700 sm:col-span-2 sm:mt-0">admin@artgallery.com</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
