/* eslint-disable jsx-a11y/no-autofocus */
import { ChangeEvent } from 'react'
import { Flex, Paper, Title, Textarea, Modal, Badge, Skeleton } from '@mantine/core'
import { IconCalendar, IconTagStarred, IconMinus } from '@tabler/icons-react'

// utils
import { isDateOverdue, formatDate } from '@/utils/validateDate'

// components
import { Labels, Button, DatePicker, Popover, CheckboxItem } from '../../common'

// type
import { ModalType, MODAL_NAME } from '@/types/Modal'

export interface CardDetailProps {
  labels: string[]
  description: string
  checkList: CheckboxItem[]
  dueDate: Date | null
  formattedDate: string
  comments: string
  modalState: ModalType
  isLoading: boolean
  onUpdateComment: (value: string) => void
  onUpdateDescription: (description: string) => void
  onUpdateLabels: (index: number, checked: boolean) => void
  onUpdateDueDate: (date: Date | null) => void
  onSaveDate: () => void
  onRemoveDate: () => void
  onRemoveCard: () => void
  setModalStateByKey: (key: ModalType) => void
}

const CardDetail = ({
  labels,
  description,
  checkList,
  dueDate,
  formattedDate,
  comments,
  modalState,
  isLoading,
  onUpdateComment,
  onUpdateDescription,
  onUpdateLabels,
  onUpdateDueDate,
  onSaveDate,
  onRemoveDate,
  onRemoveCard,
  setModalStateByKey,
}: CardDetailProps) => {
  const isLabelModalOpen = modalState === MODAL_NAME.LABEL
  const isDateModalOpen = modalState === MODAL_NAME.DATE
  const isRemoveCardModalOpen = modalState === MODAL_NAME.REMOVE_CARD
  const isEditDescriptionOpen = modalState === MODAL_NAME.EDIT_DESCRIPTION
  const isEditCommentOpen = modalState === MODAL_NAME.EDIT_COMMENT

  const taskDueDate = new Date(dueDate ?? '')
  const checkDateOverdue = isDateOverdue(taskDueDate)

  const handleOpenLabel = () => {
    setModalStateByKey(MODAL_NAME.LABEL)
  }

  const handleCloseLabel = () => {
    setModalStateByKey(null)
  }

  const handleOpenDueDate = () => {
    setModalStateByKey(MODAL_NAME.DATE)
  }

  const handleCloseDueDate = () => {
    setModalStateByKey(null)
  }

  const handleDescriptionUpdated = () => {
    setModalStateByKey(MODAL_NAME.EDIT_DESCRIPTION)
    onUpdateDescription(description)
  }

  const handleDescriptionChange = ({
    currentTarget: { value },
  }: ChangeEvent<HTMLTextAreaElement>) => {
    onUpdateDescription(value)
  }

  const handleDescriptionBlur = () => {
    setModalStateByKey(null)
  }

  const handleCommentsUpdated = () => {
    setModalStateByKey(MODAL_NAME.EDIT_COMMENT)
    onUpdateComment(comments)
  }

  const handleCommentsChange = ({ currentTarget: { value } }: ChangeEvent<HTMLTextAreaElement>) => {
    onUpdateComment(value)
  }

  const handleCommentsBlur = () => {
    setModalStateByKey(null)
  }

  const handleOpenRemoveCard = () => {
    setModalStateByKey(MODAL_NAME.REMOVE_CARD)
  }

  const handleCloseRemoveCard = () => {
    setModalStateByKey(null)
  }

  const handleRemoveCard = () => {
    setModalStateByKey(null)
  }
  return (
    <Flex justify='space-between' mih='500'>
      <Flex direction='column' w='60%'>
        <Flex direction='column' mb='20'>
          {isLoading ? (
            <Skeleton height={30} mb='10' />
          ) : (
            labels.length > 0 && (
              <Title c='backgrounds.8' order={6} mb='10'>
                Labels
              </Title>
            )
          )}
          <Flex gap='5'>
            {isLoading ? (
              <Skeleton width={50} height={30} />
            ) : (
              labels.map((label) => <Paper w='50' h='30' radius='4' bg={label} key={label} />)
            )}
          </Flex>

          {isLoading ? (
            <>
              <Skeleton height={30} mb='10' mt='10' />
              <Skeleton width={100} height={24} />
            </>
          ) : (
            dueDate && (
              <>
                <Title c='backgrounds.8' order={6} mb='10' mt='10'>
                  Due date123
                </Title>
                <Badge radius='xs' color={checkDateOverdue ? 'red' : 'blue'} tt='capitalize'>
                  {formatDate(taskDueDate)}
                  {checkDateOverdue && ', overdue'}
                </Badge>
              </>
            )
          )}
        </Flex>
        <Paper>
          <Title c='backgrounds.8' order={6} mb='10'>
            Description
          </Title>
          {isLoading ? (
            <Skeleton height={100} mb='sm' />
          ) : isEditDescriptionOpen ? (
            <Textarea
              value={description}
              onChange={handleDescriptionChange}
              onBlur={handleDescriptionBlur}
              autoFocus
              mb='sm'
              w='100%'
            />
          ) : (
            <Paper onClick={handleDescriptionUpdated} mb='sm' w='100%' p='10' bg='backgrounds.1'>
              {description || 'Add a more detailed description...'}
            </Paper>
          )}
        </Paper>

        <Paper>
          <Title c='backgrounds.8' order={6} mt='20' mb='10'>
            Comment
          </Title>
          {isLoading ? (
            <Skeleton height={100} mb='sm' />
          ) : isEditCommentOpen ? (
            <Textarea
              value={comments}
              onChange={handleCommentsChange}
              onBlur={handleCommentsBlur}
              autoFocus
              mb='sm'
              w='100%'
            />
          ) : (
            <Paper onClick={handleCommentsUpdated} mb='sm' w='100%' p='10' bg='backgrounds.4'>
              {comments || 'Write a comment...'}
            </Paper>
          )}
        </Paper>
      </Flex>

      <Flex direction='column' gap='10' w='30%'>
        <Title c='backgrounds.8' order={6}>
          Add to card
        </Title>
        <Popover
          name='Labels'
          icon={<IconTagStarred size='16' />}
          open={isLabelModalOpen}
          onOpen={handleOpenLabel}
          onClose={handleCloseLabel}
        >
          <Paper p='12' w='300'>
            {isLoading ? (
              <Skeleton height={40} />
            ) : (
              <Labels onChange={onUpdateLabels} checkList={checkList} onClose={handleCloseLabel} />
            )}
          </Paper>
        </Popover>

        <Popover
          name='Date'
          icon={<IconCalendar size='16' />}
          open={isDateModalOpen}
          onOpen={handleOpenDueDate}
          onClose={handleCloseDueDate}
        >
          <Paper p='12' w='300'>
            {isLoading ? (
              <Skeleton height={40} />
            ) : (
              <DatePicker
                value={dueDate}
                onChange={onUpdateDueDate}
                formattedDate={formattedDate}
                onSave={onSaveDate}
                onRemove={onRemoveDate}
              />
            )}
          </Paper>
        </Popover>

        <Modal.Root opened={isRemoveCardModalOpen} onClose={handleCloseRemoveCard} centered>
          <Modal.Overlay />
          <Modal.Content>
            <Modal.Header>
              <Flex align='center' justify='space-between' w='100%'>
                <Modal.Title fw='700'>Remove?</Modal.Title>
                <Modal.CloseButton m='0' />
              </Flex>
            </Modal.Header>
            <Modal.Body>
              <Modal.Title ta='center' pb='20'>
                Are you sure to remove this card?
              </Modal.Title>
              <Flex p='12' justify='flex-end' gap='20'>
                <Button variant='light' onClick={handleRemoveCard} name='Cancel' />
                <Button color='red' onClick={onRemoveCard} name='Remove Card' />
              </Flex>
            </Modal.Body>
          </Modal.Content>
        </Modal.Root>
        <Button
          size='md'
          radius='sm'
          justify='flex-start'
          variant='light'
          leftSection={<IconMinus size='16' />}
          onClick={handleOpenRemoveCard}
          name='Remove Card'
        />
      </Flex>
    </Flex>
  )
}

export default CardDetail
