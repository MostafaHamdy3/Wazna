import { createContext, use, type ReactNode } from 'react';

/**
 * Typed context for one repository (§5.1 D). The root provides the SQLite implementation;
 * tests provide a fake. Values never change after startup, so the context never re-renders.
 */
export const createRepositoryContext = <T,>(name: string) => {
  const Context = createContext<T | null>(null);

  const Provider = ({ value, children }: { value: T; children: ReactNode }) => (
    <Context value={value}>{children}</Context>
  );

  const useRepository = (): T => {
    const repository = use(Context);
    if (!repository) throw new Error(`${name} is missing: wrap the app in RepositoriesProvider.`);
    return repository;
  };

  return [Provider, useRepository] as const;
};
