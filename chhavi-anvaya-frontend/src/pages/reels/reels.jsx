// import React, { useEffect, useState, useRef } from "react";
// import { Heart, MessageCircle, Send, Bookmark, MoreVertical } from "lucide-react";

// const ReelsPage = () => {
//   const [videos, setVideos] = useState([]);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isMuted, setIsMuted] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [showComments, setShowComments] = useState(false);
//   const [commentText, setCommentText] = useState("");
//   const [showShareMenu, setShowShareMenu] = useState(false);

//   const [interactions, setInteractions] = useState({});

//   const videoRef = useRef(null);
//   const touchStartY = useRef(0);
//   const touchEndY = useRef(0);
//   const isScrolling = useRef(false);
//   const scrollTimeout = useRef(null);

//   const styles = {
//     container: {
//       position: 'fixed',
//       top: 0,
//       left: "30%",
//       width: '40vw',
//       height: '100vh',
//       // backgroundColor: '#000',
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       overflow: 'hidden',
//       userSelect: 'none'
//     },
//     videoWrapper: {
//       position: 'relative',
//       width: '100%',
//       height: '100%',
//       maxWidth: '500px',
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center'
//     },
//     video: {
//       width: '100%',
//       height: '100%',
//       objectFit: 'cover',
//       backgroundColor: '#000'
//     },
//     topBar: {
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       padding: '16px',
//       background: 'linear-gradient(to bottom, rgba(0,0,0,0.6), transparent)',
//       zIndex: 10
//     },
//     topBarTitle: {
//       color: '#fff',
//       fontWeight: 600,
//       fontSize: '18px'
//     },
//     cameraButton: {
//       color: '#fff',
//       background: 'none',
//       border: 'none',
//       cursor: 'pointer',
//       padding: '4px'
//     },
//     bottomSection: {
//       position: 'absolute',
//       bottom: 0,
//       left: 0,
//       right: 0,
//       padding: '16px',
//       paddingBottom: '24px',
//       background: 'linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.4), transparent)',
//       zIndex: 10
//     },
//     bottomContent: {
//       display: 'flex',
//       alignItems: 'flex-end',
//       justifyContent: 'space-between',
//       gap: '12px'
//     },
//     leftSection: {
//       flex: 1,
//       minWidth: 0
//     },
//     userInfo: {
//       display: 'flex',
//       alignItems: 'center',
//       gap: '8px',
//       marginBottom: '12px'
//     },
//     avatar: {
//       width: '32px',
//       height: '32px',
//       borderRadius: '50%',
//       background: 'linear-gradient(135deg, #fbbf24, #f97316)',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       flexShrink: 0
//     },
//     avatarText: {
//       color: '#fff',
//       fontSize: '12px',
//       fontWeight: 700
//     },
//     username: {
//       fontWeight: 600,
//       color: '#fff',
//       fontSize: '14px',
//       overflow: 'hidden',
//       textOverflow: 'ellipsis',
//       whiteSpace: 'nowrap'
//     },
//     followButton: {
//       padding: '2px 12px',
//       border: '1px solid #fff',
//       borderRadius: '4px',
//       fontSize: '12px',
//       fontWeight: 600,
//       color: '#fff',
//       background: 'none',
//       cursor: 'pointer',
//       flexShrink: 0
//     },
//     description: {
//       color: '#fff',
//       fontSize: '12px',
//       marginBottom: '8px',
//       lineHeight: '1.5',
//       display: '-webkit-box',
//       WebkitLineClamp: 2,
//       WebkitBoxOrient: 'vertical',
//       overflow: 'hidden'
//     },
//     audioInfo: {
//       display: 'flex',
//       alignItems: 'center',
//       gap: '8px',
//       color: '#fff',
//       fontSize: '12px'
//     },
//     audioText: {
//       overflow: 'hidden',
//       textOverflow: 'ellipsis',
//       whiteSpace: 'nowrap'
//     },
//     rightSection: {
//       display: 'flex',
//       flexDirection: 'column',
//       gap: '24px',
//       alignItems: 'center',
//       flexShrink: 0
//     },
//     actionButton: {
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       gap: '4px',
//       background: 'none',
//       border: 'none',
//       cursor: 'pointer',
//       padding: 0
//     },
//     actionCount: {
//       color: '#fff',
//       fontSize: '12px',
//       fontWeight: 600,
//       filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))'
//     },
//     profileDisc: {
//       width: '32px',
//       height: '32px',
//       borderRadius: '50%',
//       border: '2px solid #fff',
//       background: 'linear-gradient(135deg, #ef4444, #a855f7)',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       marginTop: '8px'
//     },
//     profileDiscText: {
//       color: '#fff',
//       fontSize: '12px',
//       fontWeight: 700
//     },
//     muteButton: {
//       position: 'absolute',
//       bottom: '128px',
//       right: '16px',
//       width: '32px',
//       height: '32px',
//       borderRadius: '50%',
//       backgroundColor: 'rgba(0,0,0,0.5)',
//       backdropFilter: 'blur(4px)',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       zIndex: 10,
//       border: 'none',
//       cursor: 'pointer'
//     },
//     muteIcon: {
//       fontSize: '18px'
//     },
//     commentsPanel: {
//       position: 'absolute',
//       bottom: 0,
//       left: 0,
//       right: 0,
//       backgroundColor: 'rgba(0,0,0,0.95)',
//       backdropFilter: 'blur(20px)',
//       borderTopLeftRadius: '24px',
//       borderTopRightRadius: '24px',
//       maxHeight: '70vh',
//       zIndex: 20,
//       overflow: 'hidden'
//     },
//     commentsPanelContent: {
//       padding: '16px'
//     },
//     commentsHeader: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       marginBottom: '16px'
//     },
//     commentsTitle: {
//       color: '#fff',
//       fontWeight: 700,
//       fontSize: '18px'
//     },
//     closeButton: {
//       color: '#fff',
//       fontSize: '32px',
//       lineHeight: 1,
//       background: 'none',
//       border: 'none',
//       cursor: 'pointer',
//       padding: 0
//     },
//     commentsContainer: {
//       maxHeight: '240px',
//       overflowY: 'auto',
//       marginBottom: '16px'
//     },
//     commentItem: {
//       display: 'flex',
//       gap: '12px',
//       marginBottom: '12px'
//     },
//     commentAvatar: {
//       width: '32px',
//       height: '32px',
//       borderRadius: '50%',
//       background: 'linear-gradient(135deg, #3b82f6, #a855f7)',
//       flexShrink: 0
//     },
//     commentContent: {
//       flex: 1
//     },
//     commentText: {
//       color: '#fff',
//       fontSize: '14px'
//     },
//     commentUser: {
//       fontWeight: 600
//     },
//     commentTime: {
//       color: '#9ca3af',
//       fontSize: '12px',
//       marginTop: '4px'
//     },
//     emptyComments: {
//       color: '#9ca3af',
//       textAlign: 'center',
//       padding: '32px 0'
//     },
//     commentInputContainer: {
//       display: 'flex',
//       gap: '8px'
//     },
//     commentInput: {
//       flex: 1,
//       backgroundColor: 'rgba(255,255,255,0.1)',
//       color: '#fff',
//       padding: '10px 16px',
//       borderRadius: '20px',
//       outline: 'none',
//       border: 'none',
//       fontSize: '14px'
//     },
//     commentInputPlaceholder: {
//       color: '#9ca3af'
//     },
//     postButton: {
//       backgroundColor: '#3b82f6',
//       color: '#fff',
//       padding: '10px 24px',
//       borderRadius: '20px',
//       fontWeight: 600,
//       border: 'none',
//       cursor: 'pointer',
//       fontSize: '14px'
//     },
//     sharePanel: {
//       position: 'absolute',
//       bottom: 0,
//       left: 0,
//       right: 0,
//       backgroundColor: 'rgba(0,0,0,0.95)',
//       backdropFilter: 'blur(20px)',
//       borderTopLeftRadius: '24px',
//       borderTopRightRadius: '24px',
//       zIndex: 20,
//       padding: '24px'
//     },
//     shareHeader: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       marginBottom: '24px'
//     },
//     shareTitle: {
//       color: '#fff',
//       fontWeight: 700,
//       fontSize: '18px'
//     },
//     shareGrid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(4, 1fr)',
//       gap: '24px',
//       marginBottom: '16px'
//     },
//     shareItem: {
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       gap: '8px',
//       background: 'none',
//       border: 'none',
//       cursor: 'pointer',
//       padding: 0
//     },
//     shareIcon: {
//       width: '56px',
//       height: '56px',
//       borderRadius: '50%',
//       background: 'linear-gradient(135deg, #a855f7, #ec4899)',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       fontSize: '20px',
//       fontWeight: 700,
//       color: '#fff'
//     },
//     shareLabel: {
//       color: '#fff',
//       fontSize: '12px',
//       textAlign: 'center'
//     },
//     loadingText: {
//       color: '#fff',
//       textAlign: 'center',
//       padding: '20px'
//     },
//     errorText: {
//       color: '#fff',
//       textAlign: 'center',
//       padding: '20px'
//     }
//   };

//   useEffect(() => {
//     setLoading(true);
//     fetch("http://localhost:8000/api/videos/video_list")
//       .then((res) => {
//         if (!res.ok) throw new Error("Failed to fetch videos");
//         return res.json();
//       })
//       .then((data) => {
//         console.log("API Response:", data);
//         if (data.success && data.videos && data.videos.length > 0) {
//           setVideos(data.videos);

//           const initialInteractions = {};
//           data.videos.forEach((video, idx) => {
//             initialInteractions[idx] = {
//               liked: false,
//               likeCount: Math.floor(Math.random() * 10000),
//               saved: false,
//               comments: [],
//               commentCount: Math.floor(Math.random() * 500),
//               shareCount: Math.floor(Math.random() * 1000),
//             };
//           });
//           setInteractions(initialInteractions);
//           setError(null);
//         } else {
//           setError("No videos available");
//         }
//       })
//       .catch((err) => {
//         console.error("Error fetching videos:", err);
//         setError(err.message || "Failed to load videos");
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, []);

//   const getCurrentInteraction = () => interactions[currentIndex] || {};

//   const handleLike = () => {
//     setInteractions(prev => ({
//       ...prev,
//       [currentIndex]: {
//         ...prev[currentIndex],
//         liked: !prev[currentIndex].liked,
//         likeCount: prev[currentIndex].liked
//           ? prev[currentIndex].likeCount - 1
//           : prev[currentIndex].likeCount + 1
//       }
//     }));
//   };

//   const handleSave = () => {
//     setInteractions(prev => ({
//       ...prev,
//       [currentIndex]: {
//         ...prev[currentIndex],
//         saved: !prev[currentIndex].saved
//       }
//     }));
//   };

//   const handleComment = () => {
//     setShowComments(!showComments);
//     setShowShareMenu(false);
//   };

//   const handleAddComment = () => {
//     if (commentText.trim()) {
//       setInteractions(prev => ({
//         ...prev,
//         [currentIndex]: {
//           ...prev[currentIndex],
//           comments: [
//             ...prev[currentIndex].comments,
//             {
//               id: Date.now(),
//               text: commentText,
//               user: "You",
//               timestamp: new Date().toISOString()
//             }
//           ],
//           commentCount: prev[currentIndex].commentCount + 1
//         }
//       }));
//       setCommentText("");
//     }
//   };

//   const handleShare = () => {
//     setShowShareMenu(!showShareMenu);
//     setShowComments(false);
//   };

//   const handleShareOption = (platform) => {
//     setInteractions(prev => ({
//       ...prev,
//       [currentIndex]: {
//         ...prev[currentIndex],
//         shareCount: prev[currentIndex].shareCount + 1
//       }
//     }));
//     alert(`Shared to ${platform}!`);
//     setShowShareMenu(false);
//   };

//   const handleNext = () => {
//     setShowComments(false);
//     setShowShareMenu(false);
//     setCurrentIndex((prev) => {
//       const nextIndex = prev + 1;
//       return nextIndex < videos.length ? nextIndex : 0;
//     });
//   };

//   const handlePrev = () => {
//     setShowComments(false);
//     setShowShareMenu(false);
//     setCurrentIndex((prev) => {
//       const prevIndex = prev - 1;
//       return prevIndex >= 0 ? prevIndex : videos.length - 1;
//     });
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "ArrowUp") handlePrev();
//     if (e.key === "ArrowDown") handleNext();
//   };

//   const handleWheel = (e) => {
//     e.preventDefault();
//     if (isScrolling.current) return;
//     isScrolling.current = true;

//     if (e.deltaY > 0) {
//       handleNext();
//     } else if (e.deltaY < 0) {
//       handlePrev();
//     }

//     if (scrollTimeout.current) {
//       clearTimeout(scrollTimeout.current);
//     }
//     scrollTimeout.current = setTimeout(() => {
//       isScrolling.current = false;
//     }, 200);
//   };

//   const handleTouchStart = (e) => {
//     if (isScrolling.current) return;
//     touchStartY.current = e.touches[0].clientY;
//   };

//   const handleTouchMove = (e) => {
//     if (isScrolling.current) return;
//     touchEndY.current = e.touches[0].clientY;
//   };

//   const handleTouchEnd = () => {
//     if (isScrolling.current) return;
//     const swipeDistance = touchStartY.current - touchEndY.current;
//     const minSwipeDistance = 30;

//     if (Math.abs(swipeDistance) > minSwipeDistance) {
//       isScrolling.current = true;
//       if (swipeDistance > 0) {
//         handleNext();
//       } else {
//         handlePrev();
//       }
//       setTimeout(() => {
//         isScrolling.current = false;
//       }, 300);
//     }

//     touchStartY.current = 0;
//     touchEndY.current = 0;
//   };

//   const toggleMute = () => {
//     if (videoRef.current) {
//       setIsMuted(!isMuted);
//       videoRef.current.muted = !isMuted;
//     }
//   };

//   useEffect(() => {
//     if (videoRef.current && videos.length > 0) {
//       videoRef.current.load();
//       videoRef.current.play().catch((err) => {
//         console.log("Autoplay prevented:", err);
//         setIsMuted(false);
//         if (videoRef.current) {
//           videoRef.current.muted = false;
//           videoRef.current.play().catch(e => console.log("Play failed:", e));
//         }
//       });
//     }
//   }, [currentIndex, videos]);

//   const formatCount = (count) => {
//     if (count >= 1000000) return (count / 1000000).toFixed(1) + 'M';
//     if (count >= 1000) return (count / 1000).toFixed(1) + 'K';
//     return count.toString();
//   };

//   const currentInteraction = getCurrentInteraction();

//   return (
//     <div
//       tabIndex={0}
//       onKeyDown={handleKeyPress}
//       onWheel={handleWheel}
//       onTouchStart={handleTouchStart}
//       onTouchMove={handleTouchMove}
//       onTouchEnd={handleTouchEnd}
//       style={styles.container}
//     >
//       {loading && <div style={styles.loadingText}>Loading videos...</div>}

//       {error && <div style={styles.errorText}>Error: {error}</div>}

//       {!loading && !error && videos.length > 0 && (
//         <div style={styles.videoWrapper}>
//           <video
//             ref={videoRef}
//             src={videos[currentIndex].src}
//             style={styles.video}
//             loop
//             playsInline
//             muted={isMuted}
//             autoPlay
//             onClick={() => {
//               if (videoRef.current.paused) {
//                 videoRef.current.play();
//               } else {
//                 videoRef.current.pause();
//               }
//             }}
//           />

//           {/* Top Bar */}
//           <div style={styles.topBar}>
//             <div style={styles.topBarTitle}>Reels</div>
//             <button style={styles.cameraButton}>
//               <svg style={{width: '24px', height: '24px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
//               </svg>
//             </button>
//           </div>

//           {/* Bottom Section */}
//           <div style={styles.bottomSection}>
//             <div style={styles.bottomContent}>
//               {/* Left side - Video Info */}
//               <div style={styles.leftSection}>
//                 <div style={styles.userInfo}>
//                   <div style={styles.avatar}>
//                     <span style={styles.avatarText}>YJ</span>
//                   </div>
//                   <span style={styles.username}>ysjagantimes</span>
//                   <button style={styles.followButton}>
//                     Follow
//                   </button>
//                 </div>
//                 <p style={styles.description}>
//                   హుజు మినిస్టర్ అనిల్ కుమార్ కారు తొర్రబైను... <span style={{color: '#d1d5db'}}>more</span>
//                 </p>
//                 <div style={styles.audioInfo}>
//                   <span>♪</span>
//                   <span style={styles.audioText}>original audio · ysjagantimes · Original</span>
//                 </div>
//               </div>

//               {/* Right side - Action buttons */}
//               <div style={styles.rightSection}>
//                 {/* Like */}
//                 <button
//                   onClick={handleLike}
//                   style={styles.actionButton}
//                 >
//                   <Heart
//                     size={26}
//                     fill={currentInteraction.liked ? "#ff2e63" : "none"}
//                     stroke={currentInteraction.liked ? "#ff2e63" : "white"}
//                     strokeWidth={2}
//                     style={{filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))'}}
//                   />
//                   <span style={styles.actionCount}>
//                     {formatCount(currentInteraction.likeCount)}
//                   </span>
//                 </button>

//                 {/* Comment */}
//                 <button
//                   onClick={handleComment}
//                   style={styles.actionButton}
//                 >
//                   <MessageCircle
//                     size={26}
//                     stroke="white"
//                     strokeWidth={2}
//                     fill="none"
//                     style={{filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))'}}
//                   />
//                   <span style={styles.actionCount}>
//                     {formatCount(currentInteraction.commentCount)}
//                   </span>
//                 </button>

//                 {/* Share */}
//                 <button
//                   onClick={handleShare}
//                   style={styles.actionButton}
//                 >
//                   <Send
//                     size={26}
//                     stroke="white"
//                     strokeWidth={2}
//                     style={{filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))'}}
//                   />
//                   <span style={styles.actionCount}>
//                     {formatCount(currentInteraction.shareCount)}
//                   </span>
//                 </button>

//                 {/* Save */}
//                 <button
//                   onClick={handleSave}
//                   style={styles.actionButton}
//                 >
//                   <Bookmark
//                     size={26}
//                     fill={currentInteraction.saved ? "white" : "none"}
//                     stroke="white"
//                     strokeWidth={2}
//                     style={{filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))'}}
//                   />
//                 </button>

//                 {/* More */}
//                 <button style={styles.actionButton}>
//                   <MoreVertical
//                     size={26}
//                     stroke="white"
//                     strokeWidth={2}
//                     style={{filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))'}}
//                   />
//                 </button>

//                 {/* Profile thumbnail (spinning disc) */}
//                 <div style={styles.profileDisc}>
//                   <span style={styles.profileDiscText}>YJ</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Mute button */}
//           <button
//             onClick={toggleMute}
//             style={styles.muteButton}
//           >
//             <span style={styles.muteIcon}>{isMuted ? "🔇" : "🔊"}</span>
//           </button>

//           {/* Comments Panel */}
//           {showComments && (
//             <div style={styles.commentsPanel}>
//               <div style={styles.commentsPanelContent}>
//                 <div style={styles.commentsHeader}>
//                   <h3 style={styles.commentsTitle}>
//                     Comments ({currentInteraction.commentCount})
//                   </h3>
//                   <button
//                     onClick={() => setShowComments(false)}
//                     style={styles.closeButton}
//                   >
//                     ×
//                   </button>
//                 </div>

//                 <div style={styles.commentsContainer}>
//                   {currentInteraction.comments.length > 0 ? (
//                     currentInteraction.comments.map((comment) => (
//                       <div key={comment.id} style={styles.commentItem}>
//                         <div style={styles.commentAvatar} />
//                         <div style={styles.commentContent}>
//                           <p style={styles.commentText}>
//                             <span style={styles.commentUser}>{comment.user}</span> {comment.text}
//                           </p>
//                           <p style={styles.commentTime}>Just now</p>
//                         </div>
//                       </div>
//                     ))
//                   ) : (
//                     <p style={styles.emptyComments}>No comments yet. Be the first to comment!</p>
//                   )}
//                 </div>

//                 <div style={styles.commentInputContainer}>
//                   <input
//                     type="text"
//                     value={commentText}
//                     onChange={(e) => setCommentText(e.target.value)}
//                     onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
//                     placeholder="Add a comment..."
//                     style={styles.commentInput}
//                   />
//                   <button
//                     onClick={handleAddComment}
//                     style={styles.postButton}
//                   >
//                     Post
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Share Menu */}
//           {showShareMenu && (
//             <div style={styles.sharePanel}>
//               <div style={styles.shareHeader}>
//                 <h3 style={styles.shareTitle}>Share to</h3>
//                 <button
//                   onClick={() => setShowShareMenu(false)}
//                   style={styles.closeButton}
//                 >
//                   ×
//                 </button>
//               </div>

//               <div style={styles.shareGrid}>
//                 {['WhatsApp', 'Instagram', 'Facebook', 'Twitter', 'Messenger', 'Telegram', 'Copy Link', 'More'].map((platform) => (
//                   <button
//                     key={platform}
//                     onClick={() => handleShareOption(platform)}
//                     style={styles.shareItem}
//                   >
//                     <div style={styles.shareIcon}>
//                       {platform[0]}
//                     </div>
//                     <span style={styles.shareLabel}>{platform}</span>
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       )}

//       {!loading && !error && videos.length === 0 && (
//         <div style={styles.loadingText}>No videos available</div>
//       )}
//     </div>
//   );
// };

// export default ReelsPage;

// import React, { useEffect, useState, useRef } from "react";
// import { Heart, MessageCircle, Send, Bookmark, MoreVertical, Loader2 } from "lucide-react";

// const ReelsPage = () => {
//   const [videos, setVideos] = useState([]);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isMuted, setIsMuted] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [videoLoading, setVideoLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [showComments, setShowComments] = useState(false);
//   const [commentText, setCommentText] = useState("");
//   const [showShareMenu, setShowShareMenu] = useState(false);

//   const [interactions, setInteractions] = useState({});

//   const videoRef = useRef(null);
//   const touchStartY = useRef(0);
//   const touchEndY = useRef(0);
//   const isScrolling = useRef(false);
//   const scrollTimeout = useRef(null);

//   const styles = {
//     container: {
//       position: 'fixed',
//       top: 0,
//       left: "30%",
//       width: '40vw',
//       height: '100vh',

//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       overflow: 'hidden',
//       userSelect: 'none'
//     },
//     videoWrapper: {
//       position: 'relative',
//       width: '100%',
//       height: '100%',
//       maxWidth: '500px',
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center'
//     },
//     video: {
//       width: '100%',
//       height: '100%',
//       objectFit: 'cover',
//       backgroundColor: '#000',
//       opacity: videoLoading ? 0 : 1,
//       transition: 'opacity 0.3s ease'
//     },
//     videoLoadingOverlay: {
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       bottom: 0,
//       display: 'flex',
//       flexDirection: 'column',
//       justifyContent: 'center',
//       alignItems: 'center',
//       backgroundColor: 'rgba(0,0,0,0.8)',
//       zIndex: 5,
//       gap: '16px'
//     },
//     loadingSpinner: {
//       animation: 'spin 1s linear infinite'
//     },
//     topBar: {
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       padding: '16px',
//       background: 'linear-gradient(to bottom, rgba(0,0,0,0.6), transparent)',
//       zIndex: 10,
//       opacity: videoLoading ? 0 : 1,
//       transition: 'opacity 0.3s ease'
//     },
//     topBarTitle: {
//       color: '#fff',
//       fontWeight: 600,
//       fontSize: '18px'
//     },
//     cameraButton: {
//       color: '#fff',
//       background: 'none',
//       border: 'none',
//       cursor: 'pointer',
//       padding: '4px'
//     },
//     bottomSection: {
//       position: 'absolute',
//       bottom: 0,
//       left: 0,
//       right: 0,
//       padding: '16px',
//       paddingBottom: '24px',
//       background: 'linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.4), transparent)',
//       zIndex: 10,
//       opacity: videoLoading ? 0 : 1,
//       transition: 'opacity 0.3s ease'
//     },
//     bottomContent: {
//       display: 'flex',
//       alignItems: 'flex-end',
//       justifyContent: 'space-between',
//       gap: '12px'
//     },
//     leftSection: {
//       flex: 1,
//       minWidth: 0
//     },
//     userInfo: {
//       display: 'flex',
//       alignItems: 'center',
//       gap: '8px',
//       marginBottom: '12px'
//     },
//     avatar: {
//       width: '32px',
//       height: '32px',
//       borderRadius: '50%',
//       background: 'linear-gradient(135deg, #fbbf24, #f97316)',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       flexShrink: 0
//     },
//     avatarText: {
//       color: '#fff',
//       fontSize: '12px',
//       fontWeight: 700
//     },
//     username: {
//       fontWeight: 600,
//       color: '#fff',
//       fontSize: '14px',
//       overflow: 'hidden',
//       textOverflow: 'ellipsis',
//       whiteSpace: 'nowrap'
//     },
//     followButton: {
//       padding: '2px 12px',
//       border: '1px solid #fff',
//       borderRadius: '4px',
//       fontSize: '12px',
//       fontWeight: 600,
//       color: '#fff',
//       background: 'none',
//       cursor: 'pointer',
//       flexShrink: 0,
//       transition: 'all 0.2s ease'
//     },
//     description: {
//       color: '#fff',
//       fontSize: '12px',
//       marginBottom: '8px',
//       lineHeight: '1.5',
//       display: '-webkit-box',
//       WebkitLineClamp: 2,
//       WebkitBoxOrient: 'vertical',
//       overflow: 'hidden'
//     },
//     audioInfo: {
//       display: 'flex',
//       alignItems: 'center',
//       gap: '8px',
//       color: '#fff',
//       fontSize: '12px'
//     },
//     audioText: {
//       overflow: 'hidden',
//       textOverflow: 'ellipsis',
//       whiteSpace: 'nowrap'
//     },
//     rightSection: {
//       display: 'flex',
//       flexDirection: 'column',
//       gap: '24px',
//       alignItems: 'center',
//       flexShrink: 0
//     },
//     actionButton: {
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       gap: '4px',
//       background: 'none',
//       border: 'none',
//       cursor: 'pointer',
//       padding: 0,
//       transition: 'transform 0.2s ease'
//     },
//     actionCount: {
//       color: '#fff',
//       fontSize: '12px',
//       fontWeight: 600,
//       filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))'
//     },
//     profileDisc: {
//       width: '32px',
//       height: '32px',
//       borderRadius: '50%',
//       border: '2px solid #fff',
//       background: 'linear-gradient(135deg, #ef4444, #a855f7)',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       marginTop: '8px'
//     },
//     profileDiscText: {
//       color: '#fff',
//       fontSize: '12px',
//       fontWeight: 700
//     },
//     muteButton: {
//       position: 'absolute',
//       bottom: '128px',
//       right: '16px',
//       width: '32px',
//       height: '32px',
//       borderRadius: '50%',
//       backgroundColor: 'rgba(0,0,0,0.5)',
//       backdropFilter: 'blur(4px)',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       zIndex: 10,
//       border: 'none',
//       cursor: 'pointer',
//       opacity: videoLoading ? 0 : 1,
//       transition: 'opacity 0.3s ease'
//     },
//     muteIcon: {
//       fontSize: '18px'
//     },
//     commentsPanel: {
//       position: 'absolute',
//       bottom: 0,
//       left: 0,
//       right: 0,
//       backgroundColor: 'rgba(0,0,0,0.95)',
//       backdropFilter: 'blur(20px)',
//       borderTopLeftRadius: '24px',
//       borderTopRightRadius: '24px',
//       maxHeight: '70vh',
//       zIndex: 20,
//       overflow: 'hidden'
//     },
//     commentsPanelContent: {
//       padding: '16px'
//     },
//     commentsHeader: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       marginBottom: '16px'
//     },
//     commentsTitle: {
//       color: '#fff',
//       fontWeight: 700,
//       fontSize: '18px'
//     },
//     closeButton: {
//       color: '#fff',
//       fontSize: '32px',
//       lineHeight: 1,
//       background: 'none',
//       border: 'none',
//       cursor: 'pointer',
//       padding: 0
//     },
//     commentsContainer: {
//       maxHeight: '240px',
//       overflowY: 'auto',
//       marginBottom: '16px'
//     },
//     commentItem: {
//       display: 'flex',
//       gap: '12px',
//       marginBottom: '12px'
//     },
//     commentAvatar: {
//       width: '32px',
//       height: '32px',
//       borderRadius: '50%',
//       background: 'linear-gradient(135deg, #3b82f6, #a855f7)',
//       flexShrink: 0
//     },
//     commentContent: {
//       flex: 1
//     },
//     commentText: {
//       color: '#fff',
//       fontSize: '14px'
//     },
//     commentUser: {
//       fontWeight: 600
//     },
//     commentTime: {
//       color: '#9ca3af',
//       fontSize: '12px',
//       marginTop: '4px'
//     },
//     emptyComments: {
//       color: '#9ca3af',
//       textAlign: 'center',
//       padding: '32px 0'
//     },
//     commentInputContainer: {
//       display: 'flex',
//       gap: '8px'
//     },
//     commentInput: {
//       flex: 1,
//       backgroundColor: 'rgba(255,255,255,0.1)',
//       color: '#fff',
//       padding: '10px 16px',
//       borderRadius: '20px',
//       outline: 'none',
//       border: 'none',
//       fontSize: '14px'
//     },
//     postButton: {
//       backgroundColor: '#3b82f6',
//       color: '#fff',
//       padding: '10px 24px',
//       borderRadius: '20px',
//       fontWeight: 600,
//       border: 'none',
//       cursor: 'pointer',
//       fontSize: '14px'
//     },
//     sharePanel: {
//       position: 'absolute',
//       bottom: 0,
//       left: 0,
//       right: 0,
//       backgroundColor: 'rgba(0,0,0,0.95)',
//       backdropFilter: 'blur(20px)',
//       borderTopLeftRadius: '24px',
//       borderTopRightRadius: '24px',
//       zIndex: 20,
//       padding: '24px'
//     },
//     shareHeader: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       marginBottom: '24px'
//     },
//     shareTitle: {
//       color: '#fff',
//       fontWeight: 700,
//       fontSize: '18px'
//     },
//     shareGrid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(4, 1fr)',
//       gap: '24px',
//       marginBottom: '16px'
//     },
//     shareItem: {
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       gap: '8px',
//       background: 'none',
//       border: 'none',
//       cursor: 'pointer',
//       padding: 0
//     },
//     shareIcon: {
//       width: '56px',
//       height: '56px',
//       borderRadius: '50%',
//       background: 'linear-gradient(135deg, #a855f7, #ec4899)',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       fontSize: '20px',
//       fontWeight: 700,
//       color: '#fff'
//     },
//     shareLabel: {
//       color: '#fff',
//       fontSize: '12px',
//       textAlign: 'center'
//     },
//     loadingContainer: {
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       justifyContent: 'center',
//       gap: '16px',
//       color: '#fff'
//     },
//     loadingText: {
//       fontSize: '16px',
//       color: '#9ca3af'
//     },
//     errorContainer: {
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       justifyContent: 'center',
//       gap: '16px',
//       padding: '32px',
//       color: '#fff',
//       textAlign: 'center'
//     },
//     errorIcon: {
//       fontSize: '48px'
//     },
//     errorTitle: {
//       fontSize: '20px',
//       fontWeight: 700
//     },
//     errorMessage: {
//       fontSize: '14px',
//       color: '#9ca3af'
//     },
//     retryButton: {
//       marginTop: '16px',
//       padding: '12px 32px',
//       backgroundColor: '#3b82f6',
//       color: '#fff',
//       border: 'none',
//       borderRadius: '8px',
//       fontSize: '14px',
//       fontWeight: 600,
//       cursor: 'pointer'
//     }
//   };

//   const fetchVideos = () => {
//     setLoading(true);
//     setError(null);

//     fetch("http://localhost:8000/api/videos/video_list")
//       .then((res) => {
//         if (!res.ok) throw new Error("Failed to fetch videos");
//         return res.json();
//       })
//       .then((data) => {
//         console.log("API Response:", data);
//         if (data.success && data.videos && data.videos.length > 0) {
//           setVideos(data.videos);

//           const initialInteractions = {};
//           data.videos.forEach((video, idx) => {
//             initialInteractions[idx] = {
//               liked: false,
//               likeCount: Math.floor(Math.random() * 10000),
//               saved: false,
//               comments: [],
//               commentCount: Math.floor(Math.random() * 500),
//               shareCount: Math.floor(Math.random() * 1000),
//             };
//           });
//           setInteractions(initialInteractions);
//           setError(null);
//         } else {
//           setError("No videos available");
//         }
//       })
//       .catch((err) => {
//         console.error("Error fetching videos:", err);
//         setError(err.message || "Failed to load videos");
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   };

//   useEffect(() => {
//     fetchVideos();
//   }, []);

//   const getCurrentInteraction = () => interactions[currentIndex] || {};

//   const handleLike = () => {
//     setInteractions(prev => ({
//       ...prev,
//       [currentIndex]: {
//         ...prev[currentIndex],
//         liked: !prev[currentIndex].liked,
//         likeCount: prev[currentIndex].liked
//           ? prev[currentIndex].likeCount - 1
//           : prev[currentIndex].likeCount + 1
//       }
//     }));
//   };

//   const handleSave = () => {
//     setInteractions(prev => ({
//       ...prev,
//       [currentIndex]: {
//         ...prev[currentIndex],
//         saved: !prev[currentIndex].saved
//       }
//     }));
//   };

//   const handleComment = () => {
//     setShowComments(!showComments);
//     setShowShareMenu(false);
//   };

//   const handleAddComment = () => {
//     if (commentText.trim()) {
//       setInteractions(prev => ({
//         ...prev,
//         [currentIndex]: {
//           ...prev[currentIndex],
//           comments: [
//             ...prev[currentIndex].comments,
//             {
//               id: Date.now(),
//               text: commentText,
//               user: "You",
//               timestamp: new Date().toISOString()
//             }
//           ],
//           commentCount: prev[currentIndex].commentCount + 1
//         }
//       }));
//       setCommentText("");
//     }
//   };

//   const handleShare = () => {
//     setShowShareMenu(!showShareMenu);
//     setShowComments(false);
//   };

//   const handleShareOption = (platform) => {
//     setInteractions(prev => ({
//       ...prev,
//       [currentIndex]: {
//         ...prev[currentIndex],
//         shareCount: prev[currentIndex].shareCount + 1
//       }
//     }));
//     alert(`Shared to ${platform}!`);
//     setShowShareMenu(false);
//   };

//   const handleNext = () => {
//     setShowComments(false);
//     setShowShareMenu(false);
//     setVideoLoading(true);
//     setCurrentIndex((prev) => {
//       const nextIndex = prev + 1;
//       return nextIndex < videos.length ? nextIndex : 0;
//     });
//   };

//   const handlePrev = () => {
//     setShowComments(false);
//     setShowShareMenu(false);
//     setVideoLoading(true);
//     setCurrentIndex((prev) => {
//       const prevIndex = prev - 1;
//       return prevIndex >= 0 ? prevIndex : videos.length - 1;
//     });
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "ArrowUp") handlePrev();
//     if (e.key === "ArrowDown") handleNext();
//   };

//   const handleWheel = (e) => {
//     e.preventDefault();
//     if (isScrolling.current) return;
//     isScrolling.current = true;

//     if (e.deltaY > 0) {
//       handleNext();
//     } else if (e.deltaY < 0) {
//       handlePrev();
//     }

//     if (scrollTimeout.current) {
//       clearTimeout(scrollTimeout.current);
//     }
//     scrollTimeout.current = setTimeout(() => {
//       isScrolling.current = false;
//     }, 800);
//   };

//   const handleTouchStart = (e) => {
//     if (isScrolling.current) return;
//     touchStartY.current = e.touches[0].clientY;
//   };

//   const handleTouchMove = (e) => {
//     if (isScrolling.current) return;
//     touchEndY.current = e.touches[0].clientY;
//   };

//   const handleTouchEnd = () => {
//     if (isScrolling.current) return;
//     const swipeDistance = touchStartY.current - touchEndY.current;
//     const minSwipeDistance = 30;

//     if (Math.abs(swipeDistance) > minSwipeDistance) {
//       isScrolling.current = true;
//       if (swipeDistance > 0) {
//         handleNext();
//       } else {
//         handlePrev();
//       }
//       setTimeout(() => {
//         isScrolling.current = false;
//       }, 800);
//     }

//     touchStartY.current = 0;
//     touchEndY.current = 0;
//   };

//   const toggleMute = () => {
//     if (videoRef.current) {
//       setIsMuted(!isMuted);
//       videoRef.current.muted = !isMuted;
//     }
//   };

//   useEffect(() => {
//     if (videoRef.current && videos.length > 0) {
//       setVideoLoading(true);
//       videoRef.current.load();

//       const playVideo = async () => {
//         try {
//           await videoRef.current.play();
//         } catch (err) {
//           console.log("Autoplay prevented:", err);
//           setIsMuted(false);
//           if (videoRef.current) {
//             videoRef.current.muted = false;
//             try {
//               await videoRef.current.play();
//             } catch (e) {
//               console.log("Play failed:", e);
//             }
//           }
//         }
//       };

//       playVideo();
//     }
//   }, [currentIndex, videos]);

//   const handleVideoLoaded = () => {
//     setVideoLoading(false);
//   };

//   const formatCount = (count) => {
//     if (count >= 1000000) return (count / 1000000).toFixed(1) + 'M';
//     if (count >= 1000) return (count / 1000).toFixed(1) + 'K';
//     return count.toString();
//   };

//   const currentInteraction = getCurrentInteraction();

//   // Initial loading state
//   if (loading) {
//     return (
//       <div style={styles.container}>
//         <div style={styles.loadingContainer}>
//           <Loader2 size={48} style={styles.loadingSpinner} />
//           <div style={styles.loadingText}>Loading videos...</div>
//         </div>
//       </div>
//     );
//   }

//   // Error state
//   if (error) {
//     return (
//       <div style={styles.container}>
//         <div style={styles.errorContainer}>
//           <div style={styles.errorIcon}>⚠️</div>
//           <div style={styles.errorTitle}>Oops! Something went wrong</div>
//           <div style={styles.errorMessage}>{error}</div>
//           <button onClick={fetchVideos} style={styles.retryButton}>
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // No videos state
//   if (!loading && videos.length === 0) {
//     return (
//       <div style={styles.container}>
//         <div style={styles.errorContainer}>
//           <div style={styles.errorIcon}>🎬</div>
//           <div style={styles.errorTitle}>No videos available</div>
//           <div style={styles.errorMessage}>Check back later for new content</div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div
//       tabIndex={0}
//       onKeyDown={handleKeyPress}
//       onWheel={handleWheel}
//       onTouchStart={handleTouchStart}
//       onTouchMove={handleTouchMove}
//       onTouchEnd={handleTouchEnd}
//       style={styles.container}
//     >
//       <style>{`
//         @keyframes spin {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }
//       `}</style>

//       <div style={styles.videoWrapper}>
//         <video
//           ref={videoRef}
//           src={videos[currentIndex].src}
//           style={styles.video}
//           loop
//           playsInline
//           muted={isMuted}
//           autoPlay
//           onLoadedData={handleVideoLoaded}
//           onCanPlay={handleVideoLoaded}
//           onClick={() => {
//             if (videoRef.current.paused) {
//               videoRef.current.play();
//             } else {
//               videoRef.current.pause();
//             }
//           }}
//         />

//         {/* Video Loading Overlay */}
//         {videoLoading && (
//           <div style={styles.videoLoadingOverlay}>
//             <Loader2 size={48} style={styles.loadingSpinner} />
//             <div style={styles.loadingText}>Loading video...</div>
//           </div>
//         )}

//         {/* Top Bar */}
//         <div style={styles.topBar}>
//           <div style={styles.topBarTitle}>Reels</div>
//           <button style={styles.cameraButton}>
//             <svg style={{width: '24px', height: '24px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
//             </svg>
//           </button>
//         </div>

//         {/* Bottom Section */}
//         <div style={styles.bottomSection}>
//           <div style={styles.bottomContent}>
//             {/* Left side - Video Info */}
//             <div style={styles.leftSection}>
//               <div style={styles.userInfo}>
//                 <div style={styles.avatar}>
//                   <span style={styles.avatarText}>YJ</span>
//                 </div>
//                 <span style={styles.username}>ysjagantimes</span>
//                 <button style={styles.followButton}>
//                   Follow
//                 </button>
//               </div>
//               <p style={styles.description}>
//                 హుజు మినిస్టర్ అనిల్ కుమార్ కారు తొర్రబైను... <span style={{color: '#d1d5db'}}>more</span>
//               </p>
//               <div style={styles.audioInfo}>
//                 <span>♪</span>
//                 <span style={styles.audioText}>original audio · ysjagantimes · Original</span>
//               </div>
//             </div>

//             {/* Right side - Action buttons */}
//             <div style={styles.rightSection}>
//               {/* Like */}
//               <button
//                 onClick={handleLike}
//                 style={styles.actionButton}
//               >
//                 <Heart
//                   size={26}
//                   fill={currentInteraction.liked ? "#ff2e63" : "none"}
//                   stroke={currentInteraction.liked ? "#ff2e63" : "white"}
//                   strokeWidth={2}
//                   style={{filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))'}}
//                 />
//                 <span style={styles.actionCount}>
//                   {formatCount(currentInteraction.likeCount)}
//                 </span>
//               </button>

//               {/* Comment */}
//               <button
//                 onClick={handleComment}
//                 style={styles.actionButton}
//               >
//                 <MessageCircle
//                   size={26}
//                   stroke="white"
//                   strokeWidth={2}
//                   fill="none"
//                   style={{filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))'}}
//                 />
//                 <span style={styles.actionCount}>
//                   {formatCount(currentInteraction.commentCount)}
//                 </span>
//               </button>

//               {/* Share */}
//               <button
//                 onClick={handleShare}
//                 style={styles.actionButton}
//               >
//                 <Send
//                   size={26}
//                   stroke="white"
//                   strokeWidth={2}
//                   style={{filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))'}}
//                 />
//                 <span style={styles.actionCount}>
//                   {formatCount(currentInteraction.shareCount)}
//                 </span>
//               </button>

//               {/* Save */}
//               <button
//                 onClick={handleSave}
//                 style={styles.actionButton}
//               >
//                 <Bookmark
//                   size={26}
//                   fill={currentInteraction.saved ? "white" : "none"}
//                   stroke="white"
//                   strokeWidth={2}
//                   style={{filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))'}}
//                 />
//               </button>

//               {/* More */}
//               <button style={styles.actionButton}>
//                 <MoreVertical
//                   size={26}
//                   stroke="white"
//                   strokeWidth={2}
//                   style={{filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))'}}
//                 />
//               </button>

//               {/* Profile thumbnail */}
//               <div style={styles.profileDisc}>
//                 <span style={styles.profileDiscText}>YJ</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Mute button */}
//         <button
//           onClick={toggleMute}
//           style={styles.muteButton}
//         >
//           <span style={styles.muteIcon}>{isMuted ? "🔇" : "🔊"}</span>
//         </button>

//         {/* Comments Panel */}
//         {showComments && (
//           <div style={styles.commentsPanel}>
//             <div style={styles.commentsPanelContent}>
//               <div style={styles.commentsHeader}>
//                 <h3 style={styles.commentsTitle}>
//                   Comments ({currentInteraction.commentCount})
//                 </h3>
//                 <button
//                   onClick={() => setShowComments(false)}
//                   style={styles.closeButton}
//                 >
//                   ×
//                 </button>
//               </div>

//               <div style={styles.commentsContainer}>
//                 {currentInteraction.comments.length > 0 ? (
//                   currentInteraction.comments.map((comment) => (
//                     <div key={comment.id} style={styles.commentItem}>
//                       <div style={styles.commentAvatar} />
//                       <div style={styles.commentContent}>
//                         <p style={styles.commentText}>
//                           <span style={styles.commentUser}>{comment.user}</span> {comment.text}
//                         </p>
//                         <p style={styles.commentTime}>Just now</p>
//                       </div>
//                     </div>
//                   ))
//                 ) : (
//                   <p style={styles.emptyComments}>No comments yet. Be the first to comment!</p>
//                 )}
//               </div>

//               <div style={styles.commentInputContainer}>
//                 <input
//                   type="text"
//                   value={commentText}
//                   onChange={(e) => setCommentText(e.target.value)}
//                   onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
//                   placeholder="Add a comment..."
//                   style={styles.commentInput}
//                 />
//                 <button
//                   onClick={handleAddComment}
//                   style={styles.postButton}
//                 >
//                   Post
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Share Menu */}
//         {showShareMenu && (
//           <div style={styles.sharePanel}>
//             <div style={styles.shareHeader}>
//               <h3 style={styles.shareTitle}>Share to</h3>
//               <button
//                 onClick={() => setShowShareMenu(false)}
//                 style={styles.closeButton}
//               >
//                 ×
//               </button>
//             </div>

//             <div style={styles.shareGrid}>
//               {['WhatsApp', 'Instagram', 'Facebook', 'Twitter', 'Messenger', 'Telegram', 'Copy Link', 'More'].map((platform) => (
//                 <button
//                   key={platform}
//                   onClick={() => handleShareOption(platform)}
//                   style={styles.shareItem}
//                 >
//                   <div style={styles.shareIcon}>
//                     {platform[0]}
//                   </div>
//                   <span style={styles.shareLabel}>{platform}</span>
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ReelsPage;

import React, { useEffect, useState, useRef } from "react";
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreVertical,
  Loader2,
  X,
  Camera,
  Upload,
  Check,
} from "lucide-react";

const ReelsPage = () => {
  const [videos, setVideos] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [videoLoading, setVideoLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showPostMenu, setShowPostMenu] = useState(false);
  const [showRecordingUI, setShowRecordingUI] = useState(false);
  const [showUploadUI, setShowUploadUI] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedVideo, setUploadedVideo] = useState(null);
  const [postDescription, setPostDescription] = useState("");
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const [interactions, setInteractions] = useState({});

  const videoRef = useRef(null);
  const recordVideoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const recordingTimerRef = useRef(null);
  const fileInputRef = useRef(null);
  const touchStartY = useRef(0);
  const touchEndY = useRef(0);
  const isScrolling = useRef(false);
  const scrollTimeout = useRef(null);

    const [prefetchVideoSrc, setPrefetchVideoSrc] = useState(null);

  const styles = {
    container: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      overflow: "hidden",
      userSelect: "none",
      // backgroundColor: "#000",
    },
    videoWrapper: {
      position: "relative",
      width: "100%",
      height: "100%",
      maxWidth: "500px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    video: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      backgroundColor: "#000",
      opacity: videoLoading ? 0 : 1,
      transition: "opacity 0.3s ease",
    },
    videoLoadingOverlay: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "rgba(0,0,0,0.8)",
      zIndex: 5,
      gap: "16px",
    },
    loadingSpinner: {
      animation: "spin 1s linear infinite",
    },
    topBar: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "16px",
      background: "linear-gradient(to bottom, rgba(0,0,0,0.6), transparent)",
      zIndex: 10,
      opacity: videoLoading ? 0 : 1,
      transition: "opacity 0.3s ease",
    },
    topBarTitle: {
      color: "#fff",
      fontWeight: 600,
      fontSize: "18px",
    },
    cameraButton: {
      color: "#fff",
      background: "none",
      border: "none",
      cursor: "pointer",
      padding: "4px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "transform 0.2s",
    },
    bottomSection: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      padding: "16px",
      paddingBottom: "24px",
      background:
        "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.4), transparent)",
      zIndex: 10,
      opacity: videoLoading ? 0 : 1,
      transition: "opacity 0.3s ease",
    },
    bottomContent: {
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      gap: "12px",
    },
    leftSection: {
      flex: 1,
      minWidth: 0,
    },
    userInfo: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      marginBottom: "12px",
      flexWrap: "wrap",
    },
    avatar: {
      width: "32px",
      height: "32px",
      borderRadius: "50%",
      background: "linear-gradient(135deg, #fbbf24, #f97316)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    avatarText: {
      color: "#fff",
      fontSize: "12px",
      fontWeight: 700,
    },
    username: {
      fontWeight: 600,
      color: "#fff",
      fontSize: "14px",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    },
    followButton: {
      padding: "2px 12px",
      border: "1px solid #fff",
      borderRadius: "4px",
      fontSize: "12px",
      fontWeight: 600,
      color: "#fff",
      background: "none",
      cursor: "pointer",
      flexShrink: 0,
      transition: "all 0.2s ease",
    },
    description: {
      color: "#fff",
      fontSize: "12px",
      marginBottom: "8px",
      lineHeight: "1.5",
      display: "-webkit-box",
      WebkitLineClamp: 2,
      WebkitBoxOrient: "vertical",
      overflow: "hidden",
    },
    audioInfo: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      color: "#fff",
      fontSize: "12px",
    },
    audioText: {
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    },
    rightSection: {
      display: "flex",
      flexDirection: "column",
      gap: "20px",
      alignItems: "center",
      flexShrink: 0,
    },
    actionButton: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "4px",
      background: "none",
      border: "none",
      cursor: "pointer",
      padding: 0,
      transition: "transform 0.2s ease",
    },
    actionCount: {
      color: "#fff",
      fontSize: "12px",
      fontWeight: 600,
      filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.8))",
    },
    profileDisc: {
      width: "32px",
      height: "32px",
      borderRadius: "50%",
      border: "2px solid #fff",
      background: "linear-gradient(135deg, #ef4444, #a855f7)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginTop: "8px",
    },
    profileDiscText: {
      color: "#fff",
      fontSize: "12px",
      fontWeight: 700,
    },
    muteButton: {
      position: "absolute",
      bottom: "128px",
      right: "16px",
      width: "32px",
      height: "32px",
      borderRadius: "50%",
      backgroundColor: "rgba(0,0,0,0.5)",
      backdropFilter: "blur(4px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 10,
      border: "none",
      cursor: "pointer",
      opacity: videoLoading ? 0 : 1,
      transition: "opacity 0.3s ease",
    },
    overlay: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0,0,0,0.7)",
      backdropFilter: "blur(4px)",
      zIndex: 30,
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-end",
      animation: "fadeIn 0.2s ease",
    },
    postMenu: {
      width: "100%",
      maxWidth: "500px",
      backgroundColor: "#1a1a1a",
      borderTopLeftRadius: "24px",
      borderTopRightRadius: "24px",
      padding: "24px",
      animation: "slideUp 0.3s ease",
      maxHeight: "50vh",
      overflow: "auto",
    },
    menuHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "24px",
    },
    menuTitle: {
      color: "#fff",
      fontSize: "20px",
      fontWeight: 700,
    },
    closeBtn: {
      background: "none",
      border: "none",
      color: "#fff",
      cursor: "pointer",
      padding: "4px",
    },
    menuOptions: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    },
    menuOption: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      padding: "16px",
      backgroundColor: "rgba(255,255,255,0.05)",
      borderRadius: "16px",
      border: "none",
      cursor: "pointer",
      transition: "all 0.2s",
      color: "#fff",
      textAlign: "left",
      width: "100%",
    },
    menuOptionIcon: {
      width: "48px",
      height: "48px",
      borderRadius: "50%",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    menuOptionText: {
      flex: 1,
    },

    menuOptionTitle: {
      fontSize: "16px",
      fontWeight: 600,
      marginBottom: "4px",
    },
    menuOptionDesc: {
      fontSize: "12px",
      color: "#999",
      lineHeight: "1.4",
    },
    recordingUI: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "#000",
      zIndex: 40,
      display: "flex",
      flexDirection: "column",
    },
    recordingHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "16px",
      background: "linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)",
      zIndex: 1,
    },
    recordingTimer: {
      color: "#ef4444",
      fontSize: "18px",
      fontWeight: 600,
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    recordingDot: {
      width: "8px",
      height: "8px",
      borderRadius: "50%",
      backgroundColor: "#ef4444",
      animation: "pulse 1s infinite",
    },
    videoPreview: {
      flex: 1,
      width: "100%",
      objectFit: "cover",
    },
    recordingControls: {
      padding: "24px",
      background: "linear-gradient(to top, rgba(0,0,0,0.9), transparent)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: "32px",
    },
    recordButton: {
      width: "72px",
      height: "72px",
      borderRadius: "50%",
      border: "4px solid #fff",
      backgroundColor: isRecording ? "#ef4444" : "transparent",
      cursor: "pointer",
      transition: "all 0.3s",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    recordButtonInner: {
      width: "48px",
      height: "48px",
      borderRadius: isRecording ? "8px" : "50%",
      backgroundColor: "#ef4444",
      transition: "all 0.3s",
    },
    previewUI: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      // backgroundColor: "#000",
      zIndex: 40,
      display: "flex",
      flexDirection: "column",
    },
    previewControls: {
      padding: "24px",
      background: "linear-gradient(to top, rgba(0,0,0,0.9), transparent)",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
    },
    input: {
      width: "100%",
      padding: "12px 16px",
      backgroundColor: "rgba(255,255,255,0.1)",
      border: "1px solid rgba(255,255,255,0.2)",
      borderRadius: "12px",
      color: "#fff",
      fontSize: "14px",
      outline: "none",
    },
    textarea: {
      width: "100%",
      padding: "12px 16px",
      backgroundColor: "rgba(255,255,255,0.1)",
      border: "1px solid rgba(255,255,255,0.2)",
      borderRadius: "12px",
      color: "#fff",
      fontSize: "14px",
      outline: "none",
      minHeight: "80px",
      resize: "none",
      fontFamily: "inherit",
    },
    buttonGroup: {
      display: "flex",
      gap: "12px",
    },
    primaryButton: {
      flex: 1,
      padding: "14px",
      backgroundColor: "#3b82f6",
      color: "#fff",
      border: "none",
      borderRadius: "12px",
      fontSize: "16px",
      fontWeight: 600,
      cursor: "pointer",
      transition: "all 0.2s",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
    },
    secondaryButton: {
      flex: 1,
      padding: "14px",
      backgroundColor: "rgba(255,255,255,0.1)",
      color: "#fff",
      border: "1px solid rgba(255,255,255,0.2)",
      borderRadius: "12px",
      fontSize: "16px",
      fontWeight: 600,
      cursor: "pointer",
      transition: "all 0.2s",
    },
    uploadProgress: {
      width: "100%",
      height: "4px",
      backgroundColor: "rgba(255,255,255,0.1)",
      borderRadius: "2px",
      overflow: "hidden",
      marginTop: "12px",
    },
    uploadProgressBar: {
      height: "100%",
      backgroundColor: "#3b82f6",
      transition: "width 0.3s ease",
    },
    successMessage: {
      position: "fixed",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      backgroundColor: "rgba(34, 197, 94, 0.95)",
      color: "#fff",
      padding: "24px 32px",
      borderRadius: "16px",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      fontSize: "16px",
      fontWeight: 600,
      zIndex: 50,
      animation: "fadeIn 0.3s ease",
    },
  };

  const fetchVideos = () => {
    setLoading(true);
    setError(null);
    fetch("http://localhost:8000/api/videos/video_list")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch videos");
        return res.json();
      })
      .then((data) => {
        if (data.success && data.videos && data.videos.length > 0) {
          setVideos(data.videos);

          const initialInteractions = {};
          data.videos.forEach((video, idx) => {
            initialInteractions[idx] = {
              liked: false,
              likeCount: Math.floor(Math.random() * 10000),
              saved: false,
              comments: [],
              commentCount: Math.floor(Math.random() * 500),
              shareCount: Math.floor(Math.random() * 1000),
            };
          });
          setInteractions(initialInteractions);
          setError(null);
        } else {
          setError("No videos available");
        }
      })
      .catch((err) => {
        console.error("Error fetching videos:", err);
        setError(err.message || "Failed to load videos");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  // const fetchVideos = () => {
  //   setLoading(true);
  //   setError(null);

  //   fetch("http://localhost:8000/api/videos/video_list")
  //     .then((res) => {
  //       if (!res.ok) throw new Error("Failed to fetch videos");
  //       return res.json();
  //     })
  //     .then((data) => {
  //       if (data.success && data.videos && data.videos.length > 0) {
  //         setVideos(data.videos);

  //         const initialInteractions = {};
  //         data.videos.forEach((video, idx) => {
  //           initialInteractions[idx] = {
  //             liked: false,
  //             likeCount: Math.floor(Math.random() * 10000),
  //             saved: false,
  //             comments: [],
  //             commentCount: Math.floor(Math.random() * 500),
  //             shareCount: Math.floor(Math.random() * 1000),
  //           };
  //         });
  //         setInteractions(initialInteractions);
  //         setError(null);
  //       } else {
  //         setError("No videos available");
  //       }
  //     })
  //     .catch((err) => {
  //       console.error("Error fetching videos:", err);
  //       setError(err.message || "Failed to load videos");
  //     })
  //     .finally(() => {
  //       setLoading(false);
  //     });
  // };

  // useEffect(() => {
  //   fetchVideos();
  // }, []);

  useEffect(() => {
    if (videoRef.current && videos.length > 0) {
      setVideoLoading(true);
      videoRef.current.load();

      const playVideo = async () => {
        try {
          await videoRef.current.play();
        } catch (err) {
          console.log("Autoplay prevented:", err);
        }
      };

      playVideo();
    }
  }, [currentIndex, videos]);

  // const handleVideoLoaded = () => {
  //   setVideoLoading(false);
  // };

  // placeholder/thumbnail extraction helper
  const getPoster = (video) =>
    video.poster ||
    (video.src ? video.src.replace(/\.mp4$|\.webm$/, ".jpg") : ""); // assumes mp4/webm thumbnail naming



     useEffect(() => {
    if (videos.length > 0 && videos[currentIndex+1]) {
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.href = videos[currentIndex+1].src;
      link.as = "video";
      document.head.appendChild(link);
      setPrefetchVideoSrc(videos[currentIndex+1].src);
      return () => document.head.removeChild(link);
    }
  }, [videos, currentIndex]);

  // video play logic improved
  useEffect(() => {
    setVideoLoading(true);

    if (videoRef.current && videos.length > 0) {
      videoRef.current.load();
      // Don't autoplay until ready
    }
  }, [currentIndex, videos]);

  const handleVideoLoaded = async () => {
    setVideoLoading(false);
    // play only after loaded
    try {
      await videoRef.current.play();
    } catch (err) {
      console.log("Autoplay prevented:", err);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 1080, height: 1920 },
        audio: true,
      });

      streamRef.current = stream;
      if (recordVideoRef.current) {
        recordVideoRef.current.srcObject = stream;
      }


      

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: "video/webm;codecs=vp9",
      });

      const chunks = [];
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: "video/webm" });
        setRecordedBlob(blob);
        if (recordVideoRef.current) {
          recordVideoRef.current.srcObject = null;
          recordVideoRef.current.src = URL.createObjectURL(blob);
        }
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();
      setIsRecording(true);

      recordingTimerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Unable to access camera. Please grant permission.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }

      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
      }
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("video/")) {
      setUploadedVideo(file);
      setShowUploadUI(true);
      setShowPostMenu(false);
    }
  };

  const uploadVideo = async (videoBlob, description) => {
    const formData = new FormData();
    formData.append("video", videoBlob, "video.webm");
    formData.append("description", description);
    formData.append("username", "currentuser");

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const xhr = new XMLHttpRequest();

      xhr.upload.addEventListener("progress", (e) => {
        if (e.lengthComputable) {
          const progress = (e.loaded / e.total) * 100;
          setUploadProgress(progress);
        }
      });

      xhr.addEventListener("load", () => {
        if (xhr.status === 200) {
          setShowSuccessMessage(true);
          setTimeout(() => {
            setShowSuccessMessage(false);
            setShowRecordingUI(false);
            setShowUploadUI(false);
            setRecordedBlob(null);
            setUploadedVideo(null);
            setPostDescription("");
            setRecordingTime(0);
            fetchVideos();
          }, 2000);
        } else {
          alert("Upload failed. Please try again.");
        }
        setIsUploading(false);
      });

      xhr.addEventListener("error", () => {
        alert("Upload failed. Please check your connection.");
        setIsUploading(false);
      });

      xhr.open("POST", "http://localhost:8000/api/videos/upload");
      xhr.send(formData);
    } catch (err) {
      console.error("Upload error:", err);
      alert("Upload failed. Please try again.");
      setIsUploading(false);
    }
  };

  const handlePost = () => {
    const videoToUpload = recordedBlob || uploadedVideo;
    if (videoToUpload && postDescription.trim()) {
      uploadVideo(videoToUpload, postDescription);
    } else {
      alert("Please add a description before posting");
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const formatCount = (count) => {
    // Default to 0 if count is undefined or null
    const safeCount = count ?? 0;

    if (safeCount >= 1000000) return (safeCount / 1000000).toFixed(1) + "M";
    if (safeCount >= 1000) return (safeCount / 1000).toFixed(1) + "K";
    return safeCount.toString();
  };

  const getCurrentInteraction = () => interactions[currentIndex] || {};
  const currentInteraction = getCurrentInteraction();

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.videoLoadingOverlay}>
          <Loader2 size={48} style={styles.loadingSpinner} />
          <div style={{ color: "red", fontSize: "16px" }}>
            Loading videos...
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @media (max-width: 768px) {
          .container { left: 0 !important; width: 100vw !important; }
        }

         .blurred-poster {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: blur(20px) brightness(0.7);
          z-index: 4;
          transition: opacity 0.5s;
          opacity: ${videoLoading ? 1 : 0};
        }
      `}</style>

      <div style={styles.container} className="container">
        <div style={styles.videoWrapper}>
          {/* {posterUrl && (
            <img
              src={posterUrl}
              className="blurred-poster"
              alt="Loading preview"
              draggable={false}
            />
          )} */}
          <video
            ref={videoRef}
            src={videos[currentIndex]?.src}
            style={styles.video}
            loop
            playsInline
            muted={isMuted}
            autoPlay={false} // Don't autoplay immediately
            onLoadedData={handleVideoLoaded}
            // poster={posterUrl}
            preload="auto"
          />
          {videoLoading && (
            <div style={styles.videoLoadingOverlay}>
              <Loader2 size={48} style={styles.loadingSpinner} />
            </div>
          )}
          {/* <video
            ref={videoRef}
            src={videos[currentIndex]?.src}
            style={styles.video}
            loop
            playsInline
            muted={isMuted}
            autoPlay
            onLoadedData={handleVideoLoaded}
          />

          {videoLoading && (
            <div style={styles.videoLoadingOverlay}>
              <Loader2 size={48} style={styles.loadingSpinner} />
            </div>
          )} */}

          <div style={styles.topBar}>
            <div style={styles.topBarTitle}>Reels</div>
            <button
              style={styles.cameraButton}
              onClick={() => setShowPostMenu(true)}
            >
              <Camera size={24} />
            </button>
          </div>

          <div style={styles.bottomSection}>
            <div style={styles.bottomContent}>
              <div style={styles.leftSection}>
                <div style={styles.userInfo}>
                  <div style={styles.avatar}>
                    <span style={styles.avatarText}>YJ</span>
                  </div>
                  <span style={styles.username}>ysjagantimes</span>
                  <button style={styles.followButton}>Follow</button>
                </div>
                <p style={styles.description}>
                  Amazing reel content here...{" "}
                  <span style={{ color: "#d1d5db" }}>more</span>
                </p>
              </div>

              <div style={styles.rightSection}>
                <button style={styles.actionButton}>
                  <Heart
                    size={26}
                    fill={currentInteraction.liked ? "#ff2e63" : "none"}
                    stroke="white"
                    strokeWidth={2}
                  />
                  <span style={styles.actionCount}>
                    {formatCount(currentInteraction.likeCount ?? 0)}
                  </span>
                </button>
                <button style={styles.actionButton}>
                  <MessageCircle size={26} stroke="white" strokeWidth={2} />
                  <span style={styles.actionCount}>
                    {formatCount(currentInteraction.commentCount)}
                  </span>
                </button>
                <button style={styles.actionButton}>
                  <Send size={26} stroke="white" strokeWidth={2} />
                  <span style={styles.actionCount}>
                    {formatCount(currentInteraction.shareCount)}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Post Menu */}
      {showPostMenu && (
        <div style={styles.overlay} onClick={() => setShowPostMenu(false)}>
          <div style={styles.postMenu} onClick={(e) => e.stopPropagation()}>
            <div style={styles.menuHeader}>
              <h2 style={styles.menuTitle}>Create Reel</h2>
              <button
                style={styles.closeBtn}
                onClick={() => setShowPostMenu(false)}
              >
                <X size={24} />
              </button>
            </div>
            <div style={styles.menuOptions}>
              <button
                style={styles.menuOption}
                onClick={() => {
                  setShowRecordingUI(true);
                  setShowPostMenu(false);
                  startRecording();
                }}
              >
                <div style={styles.menuOptionIcon}>
                  <Camera size={24} />
                </div>
                <div style={styles.menuOptionText}>
                  <div style={styles.menuOptionTitle}>Record Video</div>
                  <div style={styles.menuOptionDesc}>
                    Use camera to record a new reel
                  </div>
                </div>
              </button>
              <button
                style={styles.menuOption}
                onClick={() => fileInputRef.current?.click()}
              >
                <div
                  style={{
                    ...styles.menuOptionIcon,
                    background: "linear-gradient(135deg, #f093fb, #f5576c)",
                  }}
                >
                  <Upload size={24} />
                </div>
                <div style={styles.menuOptionText}>
                  <div style={styles.menuOptionTitle}>Upload Video</div>
                  <div style={styles.menuOptionDesc}>
                    Choose from your gallery
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        style={{ display: "none" }}
        onChange={handleFileSelect}
      />

      {/* Recording UI */}
      {showRecordingUI && (
        <div style={styles.recordingUI}>
          <div style={styles.recordingHeader}>
            {isRecording && (
              <div style={styles.recordingTimer}>
                <div style={styles.recordingDot} />
                {formatTime(recordingTime)}
              </div>
            )}
            <button
              style={styles.closeBtn}
              onClick={() => {
                stopRecording();
                if (streamRef.current) {
                  streamRef.current
                    .getTracks()
                    .forEach((track) => track.stop());
                }
                setShowRecordingUI(false);
                setRecordingTime(0);
              }}
            >
              <X size={24} />
            </button>
          </div>

          <video
            ref={recordVideoRef}
            style={styles.videoPreview}
            autoPlay
            playsInline
            muted
          />

          <div style={styles.recordingControls}>
            {!isRecording && !recordedBlob && (
              <button style={styles.recordButton} onClick={startRecording}>
                <div style={styles.recordButtonInner} />
              </button>
            )}
            {isRecording && (
              <button style={styles.recordButton} onClick={stopRecording}>
                <div style={styles.recordButtonInner} />
              </button>
            )}
            {recordedBlob && (
              <div style={styles.buttonGroup}>
                <button
                  style={styles.secondaryButton}
                  onClick={() => {
                    setRecordedBlob(null);
                    setRecordingTime(0);
                    startRecording();
                  }}
                >
                  Retake
                </button>
                <button
                  style={styles.primaryButton}
                  onClick={() => {
                    setShowRecordingUI(false);
                    setShowUploadUI(true);
                  }}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Upload/Preview UI */}
      {showUploadUI && (
        <div style={styles.previewUI}>
          <div style={styles.recordingHeader}>
            <div style={styles.menuTitle}>Add Details</div>
            <button
              style={styles.closeBtn}
              onClick={() => {
                setShowUploadUI(false);
                setRecordedBlob(null);
                setUploadedVideo(null);
                setPostDescription("");
                setRecordingTime(0);
              }}
            >
              <X size={24} />
            </button>
          </div>

          <video
            style={styles.videoPreview}
            src={
              recordedBlob
                ? URL.createObjectURL(recordedBlob)
                : uploadedVideo
                ? URL.createObjectURL(uploadedVideo)
                : ""
            }
            controls
            playsInline
          />

          <div style={styles.previewControls}>
            <textarea
              style={styles.textarea}
              placeholder="Write a caption..."
              value={postDescription}
              onChange={(e) => setPostDescription(e.target.value)}
              maxLength={500}
            />

            {isUploading && (
              <div style={styles.uploadProgress}>
                <div
                  style={{
                    ...styles.uploadProgressBar,
                    width: `${uploadProgress}%`,
                  }}
                />
              </div>
            )}

            <div style={styles.buttonGroup}>
              <button
                style={styles.secondaryButton}
                onClick={() => {
                  setShowUploadUI(false);
                  if (recordedBlob) {
                    setShowRecordingUI(true);
                  } else {
                    setUploadedVideo(null);
                  }
                }}
                disabled={isUploading}
              >
                Back
              </button>
              <button
                style={{
                  ...styles.primaryButton,
                  opacity: isUploading ? 0.6 : 1,
                }}
                onClick={handlePost}
                disabled={isUploading}
              >
                {isUploading ? (
                  <>
                    <Loader2 size={20} style={styles.loadingSpinner} />
                    Uploading... {Math.round(uploadProgress)}%
                  </>
                ) : (
                  <>
                    <Upload size={20} />
                    Post
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Message */}
      {showSuccessMessage && (
        <div style={styles.successMessage}>
          <Check size={24} />
          Video posted successfully!
        </div>
      )}
    </>
  );
};

export default ReelsPage;
