import React from 'react'
import { FaRegEdit, FaRegTrashAlt } from 'react-icons/fa';

export const Task = ({title, onEdit, onDelete}) => {

  return (
    <div className=' flex items-center justify-between bg-gray-200 text-white-500 rounded-lg p-2 mt-5'>
      <p className="font-medium capitalize">{title}</p>
      <div className="flex items-center gap-2">
        <button onClick={onEdit}>
          <FaRegEdit />
        </button>
        <button onClick={onDelete}>
          <FaRegTrashAlt />
        </button>
      </div>
    </div>
  )
}

export default Task ;