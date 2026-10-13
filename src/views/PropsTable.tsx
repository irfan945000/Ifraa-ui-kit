import React from 'react';
import { Table, TableHead, TableBody, TableRow, TableHeaderCell, TableCell } from '../index';

export interface PropItem {
  name: string;
  type: string;
  defaultVal: string;
  description: string;
  required?: boolean;
}

export interface PropsTableProps {
  title: string;
  propsList: PropItem[];
}

export const PropsTable: React.FC<PropsTableProps> = ({ title, propsList }) => {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.75rem', color: '#0f172a' }}>
        {title}
      </h3>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>Prop</TableHeaderCell>
            <TableHeaderCell>Type</TableHeaderCell>
            <TableHeaderCell>Default</TableHeaderCell>
            <TableHeaderCell>Description</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {propsList.map((item) => (
            <TableRow key={item.name}>
              <TableCell style={{ fontWeight: 600, color: '#2563eb', fontFamily: 'monospace' }}>
                {item.name}
                {item.required && <span style={{ color: '#ef4444', marginLeft: '2px' }}>*</span>}
              </TableCell>
              <TableCell style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#7c3aed' }}>
                {item.type}
              </TableCell>
              <TableCell style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#64748b' }}>
                {item.defaultVal || '-'}
              </TableCell>
              <TableCell>{item.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
