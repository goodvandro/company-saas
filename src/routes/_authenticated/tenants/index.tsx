import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { Tenants } from '@/features/tenants'

const tenantsSearchSchema = z.object({
  page: z.number().optional(),
  limit: z.number().optional(),
  search: z.string().optional(),
})

export const Route = createFileRoute('/_authenticated/tenants/')({
  component: Tenants,
  validateSearch: (search) => tenantsSearchSchema.parse(search),
})