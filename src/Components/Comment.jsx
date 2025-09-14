import React, { useContext, useState } from "react";
import PostHeader from "./Card/PostHeader";
import { AuthContext } from "../Context/AuthContext";
import DropDownAction from "./DropDownAction";
import { Button, Input } from "@heroui/react";
import { updateCommentApi } from "../Services/commentService";

export default function Comment({ comment, postUserId, callback }) {
  let { userData } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(comment.content);
  const [isSaving, setIsSaving] = useState(false);

  // console.log(userData);
  // console.log(postUserId);

  return (
    <>
      <div className="p-4 bg-gray-100 -mx-3">
        <div className="w-full   items-center flex justify-between ">
          <PostHeader
            photo={
              userData && userData._id === comment.commentCreator._id
                ? userData.photo
                : comment.commentCreator.photo
            }
            name={comment.commentCreator.name}
            date={comment.createdAt}
          />
          {userData &&
            userData._id === comment.commentCreator._id &&
            userData._id === postUserId && (
              <DropDownAction
                onEdit={() => setIsEditing(true)}
                callback={callback}
                commentId={comment._id}
              />
            )}
        </div>
        {isEditing ? (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setIsSaving(true);
              const res = await updateCommentApi(comment._id, editContent);
              if (res?.message) {
                setIsEditing(false);
                await callback();
              }
              setIsSaving(false);
            }}
            className="p-4 flex gap-2"
          >
            <Input
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              variant="bordered"
              placeholder="Update comment..."
            />
            <Button
              isLoading={isSaving}
              type="submit"
              color="primary"
              isDisabled={editContent.trim().length < 2}
            >
              Save
            </Button>
            <Button
              type="button"
              variant="flat"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </Button>
          </form>
        ) : (
          <p className="p-4 ">{comment.content}</p>
        )}
      </div>
    </>
  );
}
