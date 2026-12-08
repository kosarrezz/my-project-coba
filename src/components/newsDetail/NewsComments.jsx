import { useEffect, useState, useMemo } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
  Message01Icon,
  ThumbsUpIcon,
  UserIcon,
  Cancel01Icon,
} from "hugeicons-react";

import { useLanguage } from "../../context/LanguageContext";
import { NewsCommentsTranslation } from "../../constants/NewsTranslation/NewsDetail/NewsCommentsTranslation";
import {
  getNewsComments,
  getRepliesComments,
  postCommentLike,
  createNewsComment,
  createNewsReplyComment,
} from "../../api/services/getNews/NewsDetail/NewsCommentsService";

const UserAvatar = ({ src, alt, size = "w-12 h-12" }) => {
  const [error, setError] = useState(false);
  const cleanSrc = typeof src === "string" ? src.trim() : "";

  if (!cleanSrc || error) {
    return (
      <div
        className={`flex ${size} shrink-0 items-center justify-center rounded-full border border-gray-200 bg-gray-100 text-gray-400 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-500`}
      >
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

const getUserIdFromToken = () => {
  try {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");

    if (!token) return null;

    const payload = JSON.parse(atob(token.split(".")[1]));

    return (
      payload?.accounts?.[0]?.id ||
      payload?.[
        "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
      ] ||
      payload?.userId ||
      payload?.id ||
      null
    );
  } catch {
    return null;
  }
};

const NewsComments = ({ newsId }) => {
  const { language = "fa" } = useLanguage();
  const t = NewsCommentsTranslation[language] || NewsCommentsTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [likingCommentId, setLikingCommentId] = useState(null);

  const [replyId, setReplyId] = useState(null);
  const [replies, setReplies] = useState([]);
  const [replyLoading, setReplyLoading] = useState(false);
  const [replyForm, setReplyForm] = useState({
    title: "",
    describe: "",
  });

  const commentValidationSchema = useMemo(
    () =>
      Yup.object().shape({
        title: Yup.string().required(t.titleRequired),
        describe: Yup.string().required(t.describeRequired),
      }),
    [t]
  );

  const fetchComments = async () => {
    if (!newsId) return;

    try {
      setLoading(true);
      const response = await getNewsComments(newsId);
      setComments(Array.isArray(response) ? response : []);
    } catch {
      setComments([]);
      toast.error(t.fetchError);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [newsId]);

  const toggleReplyBox = async (commentId) => {
    if (replyId === commentId) {
      setReplyId(null);
      setReplies([]);
      setReplyForm({
        title: "",
        describe: "",
      });
      return;
    }

    setReplyId(commentId);
    setReplies([]);
    setReplyForm({
      title: "",
      describe: "",
    });

    try {
      setReplyLoading(true);
      const response = await getRepliesComments(commentId);
      setReplies(Array.isArray(response) ? response : []);
    } catch {
      setReplies([]);
      toast.error(t.fetchError);
    } finally {
      setReplyLoading(false);
    }
  };

  const handleLike = async (commentId) => {
    if (likingCommentId === commentId) return;

    setLikingCommentId(commentId);

    try {
      await postCommentLike(commentId);

      setComments((currentComments) =>
        currentComments.map((comment) => {
          if (comment.id !== commentId) return comment;

          const isLiked = Boolean(comment.currentUserIsLike);

          return {
            ...comment,
            currentUserIsLike: !isLiked,
            likeCount: Math.max(
              0,
              (Number(comment.likeCount) || 0) + (isLiked ? -1 : 1)
            ),
          };
        })
      );

      toast.success(t.likeSuccess);
    } catch (error) {
      toast.error(error?.response?.data?.message || t.likeError);
    } finally {
      setLikingCommentId(null);
    }
  };

  const handleCommentSubmit = async (values, { resetForm, setSubmitting }) => {
    const userId = getUserIdFromToken();

    if (!userId) {
      toast.error(t.loginRequired);
      setSubmitting(false);
      return;
    }

    try {
      setSubmitting(true);

      await createNewsComment({
        newsId,
        userIpAddress: "127.0.0.1",
        title: values.title.trim(),
        describe: values.describe.trim(),
        userId,
      });

      toast.success(t.commentSuccess);
      resetForm();
      setIsModalOpen(false);
      await fetchComments();
    } catch (error) {
      toast.error(error?.response?.data?.message || t.actionError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReplySubmit = async (event, parentId) => {
    event.preventDefault();

    if (!replyForm.describe.trim()) {
      toast.error(t.describeRequired);
      return;
    }

    const userId = getUserIdFromToken();

    if (!userId) {
      toast.error(t.loginRequired);
      return;
    }

    try {
      setSubmitting(true);

      await createNewsReplyComment({
        newsId,
        userIpAddress: "127.0.0.1",
        title: replyForm.title.trim(),
        describe: replyForm.describe.trim(),
        userId,
        parentId,
      });

      setReplyForm({
        title: "",
        describe: "",
      });

      toast.success(t.replySuccess);

      const response = await getRepliesComments(parentId);
      setReplies(Array.isArray(response) ? response : []);
    } catch (error) {
      toast.error(error?.response?.data?.message || t.actionError);
    } finally {
      setSubmitting(false);
    }
  };

  const getUserName = (item) => {
    const firstName = item?.user?.fName?.trim();
    const lastName = item?.user?.lName?.trim();
    const userFullName = [firstName, lastName].filter(Boolean).join(" ");

    if (userFullName) {
      return userFullName;
    }

    if (item?.userFullName && item.userFullName !== "null null") {
      return item.userFullName;
    }

    if (item?.author && item.author !== "null null") {
      return item.author;
    }

    return t.anonymousUser;
  };

  const getUserImage = (item) => {
    return (
      item?.user?.currentPictureAddress ||
      item?.userPicture ||
      item?.pictureAddress ||
      null
    );
  };

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="my-8 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-8"
    >
      <div className="mb-8 flex items-center justify-between border-b border-gray-100 pb-6 dark:border-neutral-800">
        <h2 className="text-xl font-black text-gray-900 dark:text-white">
          {t.sectionTitle}
        </h2>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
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
                {t.formTitle}
              </h3>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 focus-visible:outline-none"
                aria-label={t.cancel}
              >
                <Cancel01Icon size={20} />
              </button>
            </div>

            <Formik
              initialValues={{
                title: "",
                describe: "",
              }}
              validationSchema={commentValidationSchema}
              onSubmit={handleCommentSubmit}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-3">
                  <div>
                    <Field
                      name="title"
                      placeholder={t.titlePlaceholder}
                      className="w-full rounded-2xl border border-gray-200 p-3 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                    />
                    <ErrorMessage
                      name="title"
                      component="span"
                      className="mt-1 block text-xs text-red-500"
                    />
                  </div>

                  <div>
                    <Field
                      as="textarea"
                      rows={4}
                      name="describe"
                      placeholder={t.describePlaceholder}
                      className="w-full resize-none rounded-2xl border border-gray-200 p-3 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                    />
                    <ErrorMessage
                      name="describe"
                      component="span"
                      className="mt-1 block text-xs text-red-500"
                    />
                  </div>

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
                      disabled={isSubmitting}
                      className="rounded-xl bg-[#0CBDE2] px-5 py-2 text-sm font-bold text-white disabled:opacity-50"
                    >
                      {isSubmitting ? t.submitting : t.submitBtn}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      )}

      {loading ? (
        <div className="py-8 text-center text-xs text-gray-400">...</div>
      ) : comments.length > 0 ? (
        <div className="space-y-6">
          {comments.map((item) => {
            const author = getUserName(item);

            return (
              <article
                key={item.id}
                className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
              >
                <div className="mb-4 flex items-center gap-3">
                  <UserAvatar src={getUserImage(item)} alt={author} />

                  <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                      {author}
                    </h4>

                    <span className="text-xs text-gray-400">
                      {item.inserDate?.slice(0, 10)}
                    </span>
                  </div>
                </div>

                {item.title && (
                  <h5 className="mb-2 text-sm font-bold text-gray-800 dark:text-neutral-200">
                    {item.title}
                  </h5>
                )}

                <p className="mb-4 text-sm leading-relaxed text-gray-600 dark:text-neutral-300">
                  {item.describe}
                </p>

                <div className="flex items-center justify-between border-t border-gray-100 pt-3 dark:border-neutral-800">
                  <button
                    type="button"
                    onClick={() => toggleReplyBox(item.id)}
                    className="text-xs font-bold text-[#0CBDE2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2]"
                  >
                    {t.reply}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleLike(item.id)}
                    disabled={likingCommentId === item.id}
                    className={`flex items-center gap-1 text-xs transition-colors disabled:cursor-wait disabled:opacity-60 ${
                      item.currentUserIsLike
                        ? "text-[#0CBDE2]"
                        : "text-gray-500"
                    }`}
                  >
                    <ThumbsUpIcon size={16} />
                    <span>{item.likeCount}</span>
                  </button>
                </div>

                {replyId === item.id && (
                  <div className="mt-4 rounded-2xl border-r-4 border-r-[#0CBDE2] bg-gray-50/70 p-4 dark:bg-neutral-800/40 sm:mr-6">
                    {replyLoading ? (
                      <p className="text-center text-xs text-gray-400">...</p>
                    ) : (
                      <div className="space-y-3">
                        {replies.map((reply) => {
                          const replyAuthor = getUserName(reply);

                          return (
                            <div
                              key={reply.id}
                              className="border-b border-gray-200/60 pb-3 text-xs last:border-0 dark:border-neutral-700/60"
                            >
                              <div className="mb-2 flex items-center gap-2">
                                <UserAvatar
                                  src={getUserImage(reply)}
                                  alt={replyAuthor}
                                  size="w-8 h-8"
                                />

                                <div>
                                  <span className="font-bold text-gray-900 dark:text-white">
                                    {replyAuthor}
                                  </span>

                                  <div className="text-gray-400">
                                    {reply.inserDate?.slice(0, 10)}
                                  </div>
                                </div>
                              </div>

                              {reply.title && (
                                <p className="mb-1 font-bold">{reply.title}</p>
                              )}

                              <p className="leading-relaxed text-gray-600 dark:text-neutral-300">
                                {reply.describe}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    <form
                      onSubmit={(event) => handleReplySubmit(event, item.id)}
                      className="mt-4 space-y-3 border-t border-gray-200 pt-3 dark:border-neutral-700"
                    >
                      <input
                        type="text"
                        value={replyForm.title}
                        onChange={(event) =>
                          setReplyForm({
                            ...replyForm,
                            title: event.target.value,
                          })
                        }
                        placeholder={t.titlePlaceholder}
                        className="w-full rounded-xl border border-gray-200 bg-white p-2.5 text-xs dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                      />

                      <textarea
                        rows="2"
                        value={replyForm.describe}
                        onChange={(event) =>
                          setReplyForm({
                            ...replyForm,
                            describe: event.target.value,
                          })
                        }
                        placeholder={t.describePlaceholder}
                        className="w-full resize-none rounded-xl border border-gray-200 bg-white p-2.5 text-xs dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                      />

                      <div className="flex justify-end">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="rounded-xl bg-[#0CBDE2] px-4 py-2 text-xs font-bold text-white disabled:opacity-50"
                        >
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
        <div className="py-8 text-center text-xs text-gray-400">
          {t.noComments}
        </div>
      )}
    </section>
  );
};

export default NewsComments;
