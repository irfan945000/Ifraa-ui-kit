import React, { TableHTMLAttributes, HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'react';
import { theme } from '../../theme';
import { cx } from '../../utils';

export const Table: React.FC<TableHTMLAttributes<HTMLTableElement>> = ({
  children,
  className,
  style,
  ...props
}) => (
  <div style={{ overflowX: 'auto', width: '100%', borderRadius: theme.borderRadius.md }}>
    <table
      className={cx('ifra-table', className)}
      style={{
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'left',
        fontFamily: theme.typography.fontFamily.sans,
        fontSize: theme.typography.fontSize.sm,
        ...style,
      }}
      {...props}
    >
      {children}
    </table>
  </div>
);

export const TableHead: React.FC<HTMLAttributes<HTMLTableSectionElement>> = ({
  children,
  className,
  style,
  ...props
}) => (
  <thead
    className={cx('ifra-table-head', className)}
    style={{
      backgroundColor: theme.colors.neutral.gray100,
      color: theme.colors.neutral.gray600,
      fontWeight: theme.typography.fontWeight.semibold,
      ...style,
    }}
    {...props}
  >
    {children}
  </thead>
);

export const TableBody: React.FC<HTMLAttributes<HTMLTableSectionElement>> = ({
  children,
  className,
  style,
  ...props
}) => (
  <tbody className={cx('ifra-table-body', className)} style={style} {...props}>
    {children}
  </tbody>
);

export const TableRow: React.FC<HTMLAttributes<HTMLTableRowElement>> = ({
  children,
  className,
  style,
  ...props
}) => (
  <tr
    className={cx('ifra-table-row', className)}
    style={{
      borderBottom: `1px solid ${theme.colors.neutral.gray200}`,
      transition: 'background-color 0.15s ease',
      ...style,
    }}
    {...props}
  >
    {children}
  </tr>
);

export const TableHeaderCell: React.FC<ThHTMLAttributes<HTMLTableCellElement>> = ({
  children,
  className,
  style,
  ...props
}) => (
  <th
    className={cx('ifra-table-th', className)}
    style={{
      padding: `${theme.spacing.xs} ${theme.spacing.md}`,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.neutral.gray600,
      fontSize: theme.typography.fontSize.xs,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      ...style,
    }}
    {...props}
  >
    {children}
  </th>
);

export const TableCell: React.FC<TdHTMLAttributes<HTMLTableCellElement>> = ({
  children,
  className,
  style,
  ...props
}) => (
  <td
    className={cx('ifra-table-td', className)}
    style={{
      padding: `${theme.spacing.xs} ${theme.spacing.md}`,
      color: theme.colors.neutral.gray800,
      verticalAlign: 'middle',
      ...style,
    }}
    {...props}
  >
    {children}
  </td>
);
