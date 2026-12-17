if (typeof window !== 'undefined') {
  const originalInsertBefore = Node.prototype.insertBefore;
  const originalAppendChild = Node.prototype.appendChild;
  const originalRemoveChild = Node.prototype.removeChild;

  Node.prototype.insertBefore = function <T extends Node>(
    newNode: T,
    referenceNode: Node | null,
  ): T {
    if (referenceNode && referenceNode.parentNode !== this) {
      console.error('🚨 INVALID insertBefore', {
        parent: this,
        newNode,
        referenceNode,
        actualParent: referenceNode.parentNode,
      });

      console.trace('🔎 insertBefore call stack');

      // The reference node is no longer inside this parent.
      // Avoid passing an invalid reference to the native DOM API.
      return originalAppendChild.call(this, newNode) as T;
    }

    return originalInsertBefore.call(this, newNode, referenceNode) as T;
  };

  Node.prototype.appendChild = function <T extends Node>(newNode: T): T {
    return originalAppendChild.call(this, newNode) as T;
  };

  Node.prototype.removeChild = function <T extends Node>(child: T): T {
    return originalRemoveChild.call(this, child) as T;
  };
}
