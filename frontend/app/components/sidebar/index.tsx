export default function Sidebar({ children }: { children: React.ReactNode}) {
    return (
      <main className={'flex'}>
          <aside className={'max-lg:hidden w-1/12 border-r border-gray-200 dark:border-gray-800'}></aside>
          <section className={'lg:w-11/12'}>{children}</section>
      </main>
    );
}