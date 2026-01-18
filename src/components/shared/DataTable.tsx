import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface Column<T> {
  key: keyof T | string;
  label: string;
  render?: (item: T) => React.ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  title?: string;
  data: T[];
  columns: Column<T>[];
  emptyMessage?: string;
  actions?: React.ReactNode;
  onRowClick?: (item: T) => void;
}

export function DataTable<T extends { id: number | string }>({
  title,
  data,
  columns,
  emptyMessage = 'Aucune donnée disponible',
  actions,
  onRowClick,
}: DataTableProps<T>) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="shadow-card">
        {(title || actions) && (
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            {title && <CardTitle className="text-xl font-display">{title}</CardTitle>}
            {actions && <div>{actions}</div>}
          </CardHeader>
        )}
        <CardContent className={!title && !actions ? 'pt-6' : ''}>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  {columns.map((column) => (
                    <TableHead
                      key={column.key.toString()}
                      className={cn('text-muted-foreground font-semibold', column.className)}
                    >
                      {column.label}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="text-center py-8 text-muted-foreground"
                    >
                      {emptyMessage}
                    </TableCell>
                  </TableRow>
                ) : (
                  data.map((item, index) => (
                    <TableRow
                      key={item.id}
                      className={cn(
                        'border-border transition-colors',
                        onRowClick && 'cursor-pointer hover:bg-muted/50'
                      )}
                      onClick={() => onRowClick?.(item)}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      {columns.map((column) => (
                        <TableCell key={column.key.toString()} className={column.className}>
                          {column.render
                            ? column.render(item)
                            : (item[column.key as keyof T] as React.ReactNode)}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
