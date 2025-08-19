import { DatePicker } from '@mantine/dates'
import { Flex } from '@mantine/core'
import Button from '../Button'
import Input from '../Input'

interface DatePickerComponentProps {
  value: Date | null
  onChange: (date: Date | null) => void
  formattedDate: string
  onSave: () => void
  onRemove: () => void
}

const DatePickerComponent = ({
  value,
  onChange,
  formattedDate,
  onSave,
  onRemove,
}: DatePickerComponentProps) => {
  return (
    <>
      <DatePicker value={value} onChange={onChange} />
      <Input value={formattedDate} />
      <Flex direction='row' justify='flex-end' gap='10' pt={10}>
        <Button variant={value ? 'light' : ''} onClick={onRemove} disabled={!value} name='Remove' />
        <Button onClick={onSave} disabled={!value} name='Save' />
      </Flex>
    </>
  )
}

export default DatePickerComponent
