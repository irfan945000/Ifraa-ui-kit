import { ReactNode, ComponentPropsWithoutRef, ElementType } from 'react';

export type ComponentSize = 'sm' | 'md' | 'lg';

export type ComponentVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';

export interface BaseComponentProps {
  className?: string;
  children?: ReactNode;
  id?: string;
}

export type PolymorphicProps<T extends ElementType, P = {}> = P &
  Omit<ComponentPropsWithoutRef<T>, keyof P | 'as'> & {
    as?: T;
  };
