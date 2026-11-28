"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Send, 
  Image as ImageIcon, 
  Video, 
  ShieldCheck, 
  Globe, 
  Lock, 
  Sparkles,
  ThumbsUp,
  Smile,
  CheckCircle2,
  MoreVertical,
  PlusCircle
} from "lucide-react";
import { Post, PostComment } from "@/lib/types";

// بذور أولية للمنشورات الاجتماعية والحائط
const INITIAL_POSTS: Post[] = [
  {
    id: "post-1",
    author_id: "dev-muslim-1972",
    author_name: "م. مسلم عقيل عبد الحسن العنزي",
    author_role: "developer",
    content: "بسم الله الرحمن الرحيم. نبارك لجميع أبناء وعشائر قبيلة عنزة الوائلية، وبالخصوص أهلنا الكرام من عشيرة الملالي أحفاد الملة عبد الله والملة محمود في النجف الأشرف والعراق، إطلاق منصتنا الرقمية الموحدة لتوثيق الأنساب والتاريخ والتواصل وفق أعلى معايير الحوكمة المعمارية B.R.I.C.K v4.0. نسأل الله أن يجمعنا دائماً على الخير وصلة الأرحام.",
    image_url: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1000&q=80",
    visibility: "public",
    created_at: "منذ ساعتين",
    likes_count: 54,
    comments_count: 5,
    reactions: { like: 32, heart: 16, proud: 6 },
  },
  {
    id: "post-2",
    author_id: "sheikh-1",
    author_name: "الشيخ العام لعشيرة الملالي",
    author_role: "sheikh",
    content: "أهلاً وسهلاً بكافة الإخوة والأخوات وأبناء عمومتنا الكرام وضيوفنا الزوار. ديوان العشيرة في النجف مفتوح دائماً لإصلاح ذات البين، وتوثيق شجرة العائلة أمانة وائلية ننقلها للأجيال القادمة بعزة وأصالة.",
    visibility: "public",
    created_at: "منذ 5 ساعات",
    likes_count: 41,
    comments_count: 3,
    reactions: { like: 22, proud: 19 },
  },
  {
    id: "post-3",
    author_id: "trustee-1",
    author_name: "معتمد العشيرة لشؤون الأنساب",
    author_role: "trustee",
    content: "نحيطكم علماً بأن تدقيق وتثبيت فروع وأفخاذ العشيرة مستمر يومياً في مشجر الأنساب الرقمي المنحدر من الملة عبد الله والملة محمود. نرجو من رؤساء الأسر مراجعة بيانات أبنائهم وتحديث تاريخ الولادات والسكن.",
    visibility: "clan_only",
    created_at: "منذ يوم واحد",
    likes_count: 27,
    comments_count: 2,
    reactions: { like: 21, heart: 6 },
  }
];

export default function FeedPage() {
  const { user, role } = useAuth();
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  
  // حالة إنشاء منشور جديد
  const [newContent, setNewContent] = useState("");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [newVideoUrl, setNewVideoUrl] = useState("");
  const [newVisibility, setNewVisibility] = useState<"public" | "clan_only">("public");
  const [showMediaInput, setShowMediaInput] = useState(false);

  // تعليقات المنشورات
  const [commentsMap, setCommentsMap] = useState<Record<string, PostComment[]>>({
    "post-1": [
      {
        id: "c1",
        post_id: "post-1",
        author_name: "علي مسلم عقيل العنزي",
        content: "بارك الله بجهودكم الهندسية العظيمة يا أبا عقيل، تطبيق مفخرة للعشيرة والوطن.",
        is_guest: false,
        created_at: "منذ ساعة",
      },
      {
        id: "c2",
        post_id: "post-1",
        author_name: "زائر من قبيلة شمر",
        content: "والنعم من عشيرة الملالي وقبيلة عنزة الوائلية العريقة وأهل النجف الأشرف الكرام.",
        is_guest: true,
        created_at: "منذ 45 دقيقة",
      }
    ]
  });

  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [guestNameInputs, setGuestNameInputs] = useState<Record<string, string>>({});

  // إضافة منشور جديد
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    const newPost: Post = {
      id: "post-" + Date.now(),
      author_id: user?.id || "guest",
      author_name: user?.full_name || "عضو العشيرة",
      author_role: role,
      content: newContent,
      image_url: newImageUrl || undefined,
      video_url: newVideoUrl || undefined,
      visibility: newVisibility,
      created_at: "الآن",
      likes_count: 1,
      comments_count: 0,
      reactions: { like: 1 },
      user_reaction: "like"
    };

    setPosts([newPost, ...posts]);
    setNewContent("");
    setNewImageUrl("");
    setNewVideoUrl("");
    setShowMediaInput(false);
  };

  // تفاعل الإعجاب والإيموجيات
  const handleReaction = (postId: string, reactionType: string) => {
    setPosts(posts.map(p => {
      if (p.id === postId) {
        const currentReactions = { ...p.reactions };
        const hasReacted = p.user_reaction === reactionType;

        if (hasReacted) {
          currentReactions[reactionType] = Math.max(0, (currentReactions[reactionType] || 1) - 1);
          return {
            ...p,
            user_reaction: undefined,
            likes_count: Math.max(0, p.likes_count - 1),
            reactions: currentReactions
          };
        } else {
          currentReactions[reactionType] = (currentReactions[reactionType] || 0) + 1;
          return {
            ...p,
            user_reaction: reactionType,
            likes_count: p.likes_count + 1,
            reactions: currentReactions
          };
        }
      }
      return p;
    }));
  };

  // إرسال تعليق (سواء عضو مسجل أو زائر كريم للمنشور العام)
  const handleAddComment = (postId: string) => {
    const text = commentInputs[postId]?.trim();
    if (!text) return;

    const authorName = user 
      ? user.full_name 
      : (guestNameInputs[postId]?.trim() || "زائر كريم");

    const newComment: PostComment = {
      id: "comm-" + Date.now(),
      post_id: postId,
      author_id: user?.id,
      author_name: authorName,
      content: text,
      is_guest: !user,
      created_at: "الآن"
    };

    setCommentsMap({
      ...commentsMap,
      [postId]: [...(commentsMap[postId] || []), newComment]
    });

    setPosts(posts.map(p => p.id === postId ? { ...p, comments_count: p.comments_count + 1 } : p));
    setCommentInputs({ ...commentInputs, [postId]: "" });
  };

  // تصفية المنشورات: الزائر يرى فقط المنشورات العامة (المتطلب رقم 4)
  const visiblePosts = posts.filter(p => {
    if (user) return true;
    return p.visibility === "public";
  });

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      {/* صندوق كتابة منشور جديد (للأعضاء المسجلين أو المشرفين) */}
      {user ? (
        <div className="rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-5 space-y-4 shadow-sm dark:shadow-xl transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center font-bold text-stone-950 text-sm">
              {user.full_name.slice(0, 1)}
            </div>
            <div>
              <div className="font-bold text-stone-900 dark:text-stone-100 text-sm">{user.full_name}</div>
              <div className="text-[11px] text-amber-700 dark:text-amber-400 font-semibold">انشر في حائط العشيرة</div>
            </div>
          </div>

          <form onSubmit={handleCreatePost} className="space-y-3">
            <textarea
              rows={3}
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="اكتب كلمة، خبراً، أو توثيقاً لأبناء العشيرة والزوار..."
              className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-2xl p-3 text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 resize-none"
            />

            {showMediaInput && (
              <div className="p-3 bg-stone-50 dark:bg-stone-950 rounded-2xl border border-stone-200 dark:border-stone-800 space-y-2 text-xs">
                <input
                  type="url"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  placeholder="رابط صورة (Cloudflare R2: mulali-images)..."
                  className="w-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-lg px-3 py-1.5 text-stone-900 dark:text-stone-200 focus:outline-none focus:border-amber-500 font-mono"
                />
                <input
                  type="url"
                  value={newVideoUrl}
                  onChange={(e) => setNewVideoUrl(e.target.value)}
                  placeholder="رابط فيديو (Cloudflare R2: mulali-vedios)..."
                  className="w-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-lg px-3 py-1.5 text-stone-900 dark:text-stone-200 focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100 dark:border-stone-800 text-xs">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowMediaInput(!showMediaInput)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:text-amber-700 dark:hover:text-amber-300 transition"
                >
                  <ImageIcon className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>إرفاق وسائط (R2)</span>
                </button>

                <select
                  value={newVisibility}
                  onChange={(e) => setNewVisibility(e.target.value as any)}
                  className="bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 rounded-xl px-2.5 py-1.5 text-xs focus:outline-none"
                >
                  <option value="public">🌍 عام (مع الزوار)</option>
                  <option value="clan_only">🔒 خاص بالعشيرة</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={!newContent.trim()}
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition disabled:opacity-40"
              >
                نشر الآن
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-600/30 flex items-center justify-between gap-4 text-xs transition-colors">
          <div className="text-stone-700 dark:text-stone-300">
            أنت تتصفح الحائط كـ <strong className="text-amber-800 dark:text-amber-300">زائر كريم</strong>؛ يمكنك قراءة المنشورات العامة والتعليق بحرية دون الحاجة لحساب.
          </div>
        </div>
      )}

      {/* قائمة المنشورات */}
      <div className="space-y-6">
        {visiblePosts.map((post) => {
          const postComments = commentsMap[post.id] || [];
          const isCommenting = activeCommentPostId === post.id;

          return (
            <article
              key={post.id}
              className="rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 overflow-hidden shadow-sm dark:shadow-xl space-y-4 p-5 sm:p-6 transition-colors"
            >
              {/* ترويسة المنشور */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-stone-100 dark:bg-stone-800 border border-amber-500/40 flex items-center justify-center font-bold text-amber-700 dark:text-amber-300 text-xs">
                    {post.author_name.slice(0, 1)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-stone-900 dark:text-stone-100 text-xs sm:text-sm">{post.author_name}</span>
                      {post.author_role === "developer" && (
                        <span className="text-[10px] bg-amber-500/20 text-amber-800 dark:text-amber-300 px-2 py-0.5 rounded-full font-bold">مطور المنظومة</span>
                      )}
                      {post.author_role === "sheikh" && (
                        <span className="text-[10px] bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded-full font-bold">شيخ العشيرة</span>
                      )}
                    </div>
                    <div className="text-[10px] text-stone-500 dark:text-stone-400 flex items-center gap-2 mt-0.5">
                      <span>{post.created_at}</span>
                      <span>•</span>
                      {post.visibility === "public" ? (
                        <span className="flex items-center gap-1 text-stone-500 dark:text-stone-400">
                          <Globe className="w-3 h-3" /> عام
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-amber-700 dark:text-amber-400">
                          <Lock className="w-3 h-3" /> عشائري
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* نص المنشور */}
              <p className="text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed whitespace-pre-line">
                {post.content}
              </p>

              {/* وسائط المنشور */}
              {post.image_url && (
                <div className="rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 max-h-96 bg-stone-100 dark:bg-stone-950">
                  <img
                    src={post.image_url}
                    alt="صورة المنشور"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* شريط الإحصائيات */}
              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 pt-2 border-t border-stone-100 dark:border-stone-800/80">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-amber-700 dark:text-amber-400 font-bold">
                    ❤️ {post.likes_count} تفاعل
                  </span>
                </div>
                <span>{postComments.length} تعليق</span>
              </div>

              {/* أزرار الإجراءات */}
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-stone-100 dark:border-stone-800 text-xs">
                <div className="flex items-center justify-center gap-1">
                  <button
                    onClick={() => handleReaction(post.id, "like")}
                    className={`flex items-center gap-1.5 py-1.5 px-3 rounded-xl transition ${
                      post.user_reaction === "like"
                        ? "bg-amber-500/20 text-amber-800 dark:text-amber-300 font-bold"
                        : "hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300"
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span>أعجبني</span>
                  </button>
                  <button
                    onClick={() => handleReaction(post.id, "heart")}
                    className={`p-1.5 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800 transition ${
                      post.user_reaction === "heart" ? "text-rose-500 scale-110" : "text-stone-400"
                    }`}
                    title="أحببته"
                  >
                    ❤️
                  </button>
                  <button
                    onClick={() => handleReaction(post.id, "proud")}
                    className={`p-1.5 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800 transition ${
                      post.user_reaction === "proud" ? "text-amber-600 scale-110" : "text-stone-400"
                    }`}
                    title="فخر ووفاء"
                  >
                    👏
                  </button>
                </div>

                <button
                  onClick={() => setActiveCommentPostId(isCommenting ? null : post.id)}
                  className="flex items-center justify-center gap-1.5 py-1.5 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 transition"
                >
                  <MessageCircle className="w-4 h-4 text-stone-400" />
                  <span>التعليقات</span>
                </button>
              </div>

              {/* قسم التعليقات */}
              {isCommenting && (
                <div className="pt-3 border-t border-stone-100 dark:border-stone-800 space-y-3">
                  <div className="space-y-2">
                    {!user && (
                      <input
                        type="text"
                        placeholder="اسمك الكريم كزائر (مثال: أحمد الوائلي)..."
                        value={guestNameInputs[post.id] || ""}
                        onChange={(e) => setGuestNameInputs({ ...guestNameInputs, [post.id]: e.target.value })}
                        className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3 py-1.5 text-xs text-stone-900 dark:text-stone-200 focus:outline-none focus:border-amber-500"
                      />
                    )}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder={user ? "اكتب تعليقك..." : "اكتب تعليقك كزائر بحرية..."}
                        value={commentInputs[post.id] || ""}
                        onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleAddComment(post.id);
                        }}
                        className="flex-1 bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xl px-3.5 py-2 text-xs text-stone-900 dark:text-stone-200 focus:outline-none focus:border-amber-500"
                      />
                      <button
                        onClick={() => handleAddComment(post.id)}
                        className="p-2 rounded-xl bg-amber-500 text-stone-950 font-bold hover:bg-amber-400 transition"
                      >
                        <Send className="w-4 h-4 rotate-180" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    {postComments.map((comm) => (
                      <div
                        key={comm.id}
                        className="p-3 rounded-2xl bg-stone-50 dark:bg-stone-950/70 border border-stone-200 dark:border-stone-800 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-amber-800 dark:text-amber-300">
                            {comm.author_name}
                            {comm.is_guest && (
                              <span className="text-[10px] text-stone-500 font-normal mr-1.5">(زائر)</span>
                            )}
                          </span>
                          <span className="text-[10px] text-stone-400">{comm.created_at}</span>
                        </div>
                        <p className="text-stone-700 dark:text-stone-300 leading-relaxed">{comm.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
