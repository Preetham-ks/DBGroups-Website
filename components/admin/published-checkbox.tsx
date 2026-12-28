import { Label } from '@/components/ui/label'

export function PublishedCheckbox({ defaultChecked = false }: { defaultChecked?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <input
        id="published"
        name="published"
        type="checkbox"
        defaultChecked={defaultChecked}
        className="h-4 w-4 rounded border border-input accent-primary"
      />
      <Label htmlFor="published">Published (visible on the live site)</Label>
    </div>
  )
}
