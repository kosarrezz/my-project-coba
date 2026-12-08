import { useEffect, useState } from "react";
import {
  Message01Icon,
  ThumbsUpIcon,
  ThumbsDownIcon,
  UserIcon,
  Cancel01Icon,
  Edit02Icon,
} from "hugeicons-react";
import toast from "react-hot-toast";
import { useLanguage } from "../../context/LanguageContext";
import { CouCommentsTranslation } from "../../constants/CoursesTranslation/CoursesDetailTranslation/CouCommentsTranslation";
import {
  getCourseComments,
  addCourseComment,
  updateCourseComment,
  getCourseCommentReplies,
  addCourseCommentReply,
  addCourseCommentLike,
  addCourseCommentDislike,
  deleteCourseCommentReaction,
} from "../../api/services/courseDetailService/courseDetailService";

const UserAvatar = ({ src, alt, size = "w-12 h-12" }) => {
  const [error, setError] = useState(false);
  const cleanSrc = src?.trim();

  if (!cleanSrc || error) {
    return (
      <div className={`flex ${size} shrink-0 items-center justify-center rounded-full border border-gray-200 bg-gray-100 text-gray-400 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-500`}>
        <UserIcon size={size.includes("8") ? 16 : 22} />
      </div>
    );
  }

  return (
    <img
      src={cleanSrc}
      alt={alt}
      onError={() => setError(true)}
      className={`${size} shrink-0 rounded-full border border-gray-200 object-cover dark:border-neutral-700`}
    />
  );
};

const CourseComments = ({ courseId }) => {
  const { language = "fa" } = useLanguage();
  const t = CouCommentsTranslation[language] || CouCommentsTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [commentForm, setCommentForm] = useState({ title: "", describe: "" });

  const [replyId, setReplyId] = useState(null);
  const [replies, setReplies] = useState([]);
  const [replyLoading, setReplyLoading] = useState(false);
  const [replyForm, setReplyForm] = useState({ title: "", describe: "" });

  const fetchComments = async (silent = false) => {
    if (!courseId) return;
    try {
      if (!silent) setLoading(true);
      const res = await getCourseComments(courseId);
      setComments(Array.isArray(res) ? res : res?.data || []);
    } catch {
      setComments([]);
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [courseId]);

  const openNewModal = () => {
    setEditingId(null);
    setCommentForm({ title: "", describe: "" });
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setCommentForm({
      title: item.title || "",
      describe: item.describe || "",
    });
    setIsModalOpen(true);
  };

  const toggleReplyBox = async (id) => {
    if (replyId === id) {
      setReplyId(null);
      setReplies([]);
      return;
    }
    setReplyId(id);
    setReplyForm({ title: "", describe: "" });
    try {
      setReplyLoading(true);
      const res = await getCourseCommentReplies(courseId, id);
      setReplies(Array.isArray(res) ? res : res?.data || []);
    } catch {
      toast.error(t.errorMsg);
    } finally {
      setReplyLoading(false);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentForm.describe.trim()) {
      toast.error(t.requiredComment);
      return;
    }

    try {
      setSubmitting(true);
      if (editingId) {
        await updateCourseComment({
          commentId: editingId,
          courseId,
          title: commentForm.title.trim(),
          describe: commentForm.describe.trim(),
        });
        toast.success(t.updateSuccessMsg);
      } else {
        await addCourseComment({
          courseId,
          title: commentForm.title.trim(),
          describe: commentForm.describe.trim(),
        });
        toast.success(t.successMsg);
      }

      setCommentForm({ title: "", describe: "" });
      setEditingId(null);
      setIsModalOpen(false);
      await fetchComments(true);
    } catch {
      toast.error(t.errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReplySubmit = async (e, parentId) => {
    e.preventDefault();
    if (!replyForm.describe.trim()) {
      toast.error(t.requiredComment);
      return;
    }

    try {
      setSubmitting(true);
      await addCourseCommentReply({
        commentId: parentId,
        courseId,
        title: replyForm.title.trim(),
        describe: replyForm.describe.trim(),
      });
      setReplyForm({ title: "", describe: "" });
      toast.success(t.successMsg);
      const res = await getCourseCommentReplies(courseId, parentId);
      setReplies(Array.isArray(res) ? res : res?.data || []);
    } catch {
      toast.error(t.errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReaction = async (item, isDislike) => {
    const prevComments = [...comments];

    setComments((prev) =>
      prev.map((c) => {
        if (c.id !== item.id) return c;

        let likeCount = Number(c.likeCount) || 0;
        let disslikeCount = Number(c.disslikeCount) || 0;
        let currentUserIsLike = Boolean(c.currentUserIsLike);
        let currentUserIsDissLike = Boolean(c.currentUserIsDissLike);

        if (isDislike) {
          if (currentUserIsDissLike) {
            currentUserIsDissLike = false;
            disslikeCount = Math.max(0, disslikeCount - 1);
          } else {
            currentUserIsDissLike = true;
            disslikeCount += 1;
            if (currentUserIsLike) {
              currentUserIsLike = false;
              likeCount = Math.max(0, likeCount - 1);
            }
          }
        } else {
          if (currentUserIsLike) {
            currentUserIsLike = false;
            likeCount = Math.max(0, likeCount - 1);
          } else {
            currentUserIsLike = true;
            likeCount += 1;
            if (currentUserIsDissLike) {
              currentUserIsDissLike = false;
              disslikeCount = Math.max(0, disslikeCount - 1);
            }
          }
        }

        return {
          ...c,
          likeCount,
          disslikeCount,
          currentUserIsLike,
          currentUserIsDissLike,
        };
      })
    );

    try {
      if (isDislike) {
        item.currentUserIsDissLike
          ? await deleteCourseCommentReaction(item.id)
          : await addCourseCommentDislike(item.id);
      } else {
        item.currentUserIsLike
          ? await deleteCourseCommentReaction(item.id)
          : await addCourseCommentLike(item.id);
      }
      await fetchComments(true);
    } catch {
      setComments(prevComments);
      toast.error(t.errorMsg);
    }
  };

  return (
    <section dir={isRtl ? "rtl" : "ltr"} className="my-8 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-8">
      <div className="mb-8 flex items-center justify-between border-b border-gray-100 pb-6 dark:border-neutral-800">
        <h2 className="text-xl font-black text-gray-900 dark:text-white">
          {t.sectionTitle}
        </h2>
        <button
          type="button"
          onClick={openNewModal}
          className="flex items-center gap-2 rounded-2xl bg-[#0CBDE2] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#0aa6c7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] sm:text-sm"
        >
          <span>{t.newCommentBtn}</span>
          <Message01Icon size={18} />
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl dark:bg-neutral-900">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold text-gray-900 dark:text-white">
                {editingId ? t.editFormTitle : t.formTitle}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 focus-visible:outline-none"
              >
                <Cancel01Icon size={20} />
              </button>
            </div>
            <form onSubmit={handleCommentSubmit} className="space-y-3">
              <input
                type="text"
                value={commentForm.title}
                onChange={(e) => setCommentForm({ ...commentForm, title: e.target.value })}
                placeholder={t.titlePlaceholder}
                className="w-full rounded-2xl border border-gray-200 p-3 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
              />
              <textarea
                rows="4"
                value={commentForm.describe}
                onChange={(e) => setCommentForm({ ...commentForm, describe: e.target.value })}
                placeholder={t.commentPlaceholder}
                className="w-full resize-none rounded-2xl border border-gray-200 p-3 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl px-4 py-2 text-sm text-gray-600 dark:text-neutral-300"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-xl bg-[#0CBDE2] px-5 py-2 text-sm font-bold text-white disabled:opacity-50"
                >
                  {submitting ? t.submitting : editingId ? t.editBtn : t.submitBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading ? (
        <div className="py-8 text-center text-xs text-gray-400">...</div>
      ) : comments.length > 0 ? (
        <div className="space-y-6">
          {comments.map((item) => {
            const author = item.author && item.author !== "null null" ? item.author : t.anonymousUser;
            return (
              <article key={item.id} className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                <div className="mb-4 flex items-center gap-3">
                  <UserAvatar src={item.pictureAddress} alt={author} />
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white">{author}</h4>
                    <span className="text-xs text-gray-400">{item.insertDate?.slice(0, 10)}</span>
                  </div>
                </div>

                {item.title && <h5 className="mb-2 text-sm font-bold text-gray-800 dark:text-neutral-200">{item.title}</h5>}
                <p className="mb-4 text-sm leading-relaxed text-gray-600 dark:text-neutral-300">{item.describe}</p>

                <div className="flex items-center justify-between border-t border-gray-100 pt-3 dark:border-neutral-800">
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => toggleReplyBox(item.id)}
                      className="text-xs font-bold text-[#0CBDE2]"
                    >
                      {t.reply}
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      className="flex items-center gap-1 text-xs text-gray-400 hover:text-[#0CBDE2]"
                    >
                      <Edit02Icon size={14} />
                      <span>{t.editBtn}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleReaction(item, false)}
                      className={`flex items-center gap-1 text-xs transition-colors ${item.currentUserIsLike ? "text-[#0CBDE2]" : "text-gray-500"}`}
                    >
                      <ThumbsUpIcon size={16} />
                      <span>{item.likeCount}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReaction(item, true)}
                      className={`flex items-center gap-1 text-xs transition-colors ${item.currentUserIsDissLike ? "text-red-500" : "text-gray-500"}`}
                    >
                      <ThumbsDownIcon size={16} />
                      <span>{item.disslikeCount}</span>
                    </button>
                  </div>
                </div>

                {replyId === item.id && (
                  <div className="mt-4 rounded-2xl border-r-4 border-r-[#0CBDE2] bg-gray-50/70 p-4 dark:bg-neutral-800/40 sm:mr-6">
                    {replyLoading ? (
                      <p className="text-center text-xs text-gray-400">...</p>
                    ) : (
                      <div className="space-y-3">
                        {replies.map((reply) => (
                          <div key={reply.id} className="border-b border-gray-200/60 pb-3 text-xs last:border-0 dark:border-neutral-700/60">
                            <div className="mb-2 flex items-center gap-2">
                              <UserAvatar src={reply.pictureAddress} alt={reply.author} size="w-8 h-8" />
                              <span className="font-bold text-gray-900 dark:text-white">
                                {reply.author && reply.author !== "null null" ? reply.author : t.anonymousUser}
                              </span>
                            </div>
                            {reply.title && <p className="mb-1 font-bold">{reply.title}</p>}
                            <p className="leading-relaxed text-gray-600 dark:text-neutral-300">{reply.describe}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    <form onSubmit={(e) => handleReplySubmit(e, item.id)} className="mt-4 space-y-3 border-t border-gray-200 pt-3 dark:border-neutral-700">
                      <input
                        type="text"
                        value={replyForm.title}
                        onChange={(e) => setReplyForm({ ...replyForm, title: e.target.value })}
                        placeholder={t.titlePlaceholder}
                        className="w-full rounded-xl border border-gray-200 bg-white p-2.5 text-xs dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                      />
                      <textarea
                        rows="2"
                        value={replyForm.describe}
                        onChange={(e) => setReplyForm({ ...replyForm, describe: e.target.value })}
                        placeholder={t.commentPlaceholder}
                        className="w-full resize-none rounded-xl border border-gray-200 bg-white p-2.5 text-xs dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                      />
                      <div className="flex justify-end">
                        <button type="submit" disabled={submitting} className="rounded-xl bg-[#0CBDE2] px-4 py-2 text-xs font-bold text-white disabled:opacity-50">
                          {submitting ? t.submitting : t.sendReply}
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="py-8 text-center text-xs text-gray-400">{t.noComments}</div>
      )}
    </section>
  );
};

export default CourseComments;
