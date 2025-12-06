import { Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material"
import type { ReactNode } from "react"

type ColDef<T> = {
    title: string
    render: (t: T) => ReactNode
}

type Props<T> = {
    items: readonly T[]
    colDefs: ColDef<T>[]
}

export function MyTable<T>({ items, colDefs }: Props<T>) {
    return <Table>
        <TableHead>
            <TableRow>
                {colDefs.map((def, i) => (
                    <TableCell key={i} align="center">{def.title}</TableCell>
                ))}
            </TableRow>
        </TableHead>
        <TableBody>
            {items.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={colDefs.length} align="center" className="text-gray-500">Tidak ada data</TableCell>
                </TableRow>
            ) : items.map((r, i) => (
                <TableRow
                    key={i}
                >
                    {colDefs.map((def, i) => (
                        <TableCell key={i}>{def.render(r)}</TableCell>
                    ))}
                </TableRow>
            ))}
        </TableBody>
    </Table>
}